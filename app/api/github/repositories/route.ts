import { createHash } from "node:crypto";

import { auth } from "@/auth";
import { githubRepositoryLimiter } from "@/lib/rate-limit";
import {
  fetchPublicRepositoryPage,
  GitHubApiRequestError as GitHubRequestError,
} from "@/modules/github/public-repositories";
import type {
  GitHubApiErrorResponse,
  GitHubRepositoryDiscoveryResponse,
} from "@/modules/github/types";
import { parseGitHubUsername } from "@/modules/github/validation";

function errorResponse(
  message: string,
  status: number,
  retryAfterSeconds?: number,
): Response {
  const body: GitHubApiErrorResponse = {
    error: message,
    ...(retryAfterSeconds ? { retryAfterSeconds } : {}),
  };
  return Response.json(body, {
    status,
    headers: retryAfterSeconds
      ? { "Retry-After": String(retryAfterSeconds) }
      : undefined,
  });
}

function githubErrorResponse(error: unknown): Response {
  if (!(error instanceof GitHubRequestError)) {
    console.error("Unable to process GitHub API response", {
      errorType: error instanceof Error ? error.name : "UnknownError",
    });
    return errorResponse("GitHub is temporarily unavailable. Try again later.", 503);
  }

  console.error("GitHub API request failed", {
    resource: error.resource,
    status: error.status,
  });

  if (error.status === 401) {
    return errorResponse("GitHub rejected the public repository request.", 502);
  }
  if (error.status === 403 || error.status === 429) {
    return error.rateLimited
      ? errorResponse("GitHub API rate limit exceeded. Try again later.", 429)
      : errorResponse(
          "GitHub denied the request because of rate limits or insufficient permissions.",
          error.status,
        );
  }
  if (error.status === 404) {
    return errorResponse("The GitHub profile or resource was not found.", 404);
  }
  if (error.status === 0 || error.status >= 500) {
    return errorResponse("GitHub is temporarily unavailable. Try again later.", 503);
  }

  return errorResponse("GitHub rejected the request. Try again later.", 502);
}

export async function GET(request: Request) {
  const session = await auth();
  const userId = session?.user?.id;

  if (!userId) {
    return errorResponse("Sign in to browse repositories.", 401);
  }

  try {
    const rateLimitIdentifier = createHash("sha256")
      .update(userId)
      .digest("hex");
    const { success, reset } =
      await githubRepositoryLimiter.limit(rateLimitIdentifier);
    if (!success) {
      const retryAfterSeconds = Math.max(
        1,
        Math.ceil((reset - Date.now()) / 1000),
      );
      return errorResponse(
        "Too many repository requests. Try again shortly.",
        429,
        retryAfterSeconds,
      );
    }
  } catch (error) {
    console.error("GitHub repository rate-limit check failed", {
      errorType: error instanceof Error ? error.name : "UnknownError",
    });
    return errorResponse(
      "Repository discovery is temporarily unavailable.",
      503,
    );
  }

  const searchParams = new URL(request.url).searchParams;
  const suppliedProfiles = searchParams.getAll("profile");
  const suppliedPages = searchParams.getAll("page");
  if (
    [...searchParams.keys()].some(
      (key) => key !== "profile" && key !== "page",
    ) ||
    suppliedProfiles.length > 1 ||
    suppliedPages.length > 1
  ) {
    return errorResponse("Invalid repository query parameters.", 400);
  }

  const profileWasSupplied = suppliedProfiles.length === 1;
  const profileValue = suppliedProfiles[0];
  const username =
    profileWasSupplied && profileValue.length <= 2048
      ? parseGitHubUsername(profileValue)
      : null;
  if (profileWasSupplied && !username) {
    return errorResponse(
      "Enter a valid GitHub username or profile URL.",
      400,
    );
  }

  const pageValue = suppliedPages[0];
  const page = pageValue === undefined ? 1 : Number(pageValue);
  if (
    (pageValue !== undefined &&
      (!/^[1-9]\d*$/.test(pageValue) || !Number.isSafeInteger(page))) ||
    page > 10_000
  ) {
    return errorResponse("Page must be a positive integer.", 400);
  }

  if (!profileWasSupplied || !username) {
    return errorResponse("Enter a valid GitHub username or profile URL.", 400);
  }

  try {
    const result = await fetchPublicRepositoryPage(username, page);
    const body: GitHubRepositoryDiscoveryResponse = {
      profile: username,
      ...result,
      nextPage: result.hasMore ? page + 1 : null,
    };
    return Response.json(body);
  } catch (error) {
    return githubErrorResponse(error);
  }
}

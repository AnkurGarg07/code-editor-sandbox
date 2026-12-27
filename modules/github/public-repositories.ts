import type {
  GitHubPublicApiRepository,
  PublicGitHubRepository,
} from "./types";

export const GITHUB_REPOSITORY_PAGE_SIZE = 20;

export class GitHubApiRequestError extends Error {
  constructor(
    readonly status: number,
    readonly resource = "repositories",
    readonly rateLimited = false,
  ) {
    super("GitHub request failed.");
  }
}

export type PublicRepositoryPage = {
  repositories: PublicGitHubRepository[];
  hasMore: boolean;
};

function isGitHubPublicApiRepository(
  value: unknown,
): value is GitHubPublicApiRepository {
  if (!isRecord(value)) return false;

  const repository = value;
  return (
    typeof repository.id === "number" &&
    typeof repository.name === "string" &&
    typeof repository.full_name === "string" &&
    typeof repository.html_url === "string" &&
    (typeof repository.description === "string" ||
      repository.description === null) &&
    (typeof repository.language === "string" ||
      repository.language === null) &&
    typeof repository.stargazers_count === "number" &&
    typeof repository.updated_at === "string" &&
    typeof repository.private === "boolean"
  );
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function hasNextPage(linkHeader: string | null): boolean {
  return (
    linkHeader
      ?.split(",")
      .some((link) => /;\s*rel="?next"?/.test(link)) ?? false
  );
}

export async function fetchPublicRepositoryPage(
  username: string,
  page: number,
): Promise<PublicRepositoryPage> {
  let response: Response;
  try {
    response = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?type=owner&sort=updated&per_page=${GITHUB_REPOSITORY_PAGE_SIZE}&page=${page}`,
      {
        headers: {
          Accept: "application/vnd.github+json",
          "X-GitHub-Api-Version": "2022-11-28",
        },
        cache: "no-store",
      },
    );
  } catch {
    throw new GitHubApiRequestError(0);
  }

  if (!response.ok) {
    throw new GitHubApiRequestError(
      response.status,
      "repositories",
      response.headers.get("x-ratelimit-remaining") === "0",
    );
  }

  let data: unknown;
  try {
    data = await response.json();
  } catch {
    throw new GitHubApiRequestError(502);
  }

  if (!Array.isArray(data) || !data.every(isGitHubPublicApiRepository)) {
    throw new GitHubApiRequestError(502);
  }

  const repositories = data
    .filter((repository) => !repository.private)
    .map((repository) => ({
      id: repository.id,
      name: repository.name,
      fullName: repository.full_name,
      htmlUrl: repository.html_url,
      description: repository.description,
      language: repository.language,
      stargazersCount: repository.stargazers_count,
      updatedAt: repository.updated_at,
    }));

  return {
    repositories,
    hasMore: hasNextPage(response.headers.get("link")),
  };
}

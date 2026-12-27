"use client";

import { useCallback, useRef, useState } from "react";
import { ArrowUpRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type {
  GitHubRepositoryDiscoveryResponse,
  PublicGitHubRepository,
} from "@/modules/github/types";

type ImportRepositoryDialogProps = {
  open: boolean;
  onClose: () => void;
};

const emptyBox =
  "rounded-2xl border border-dashed px-6 py-10 text-center text-sm text-muted-foreground";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isPublicRepository(value: unknown): value is PublicGitHubRepository {
  return (
    isRecord(value) &&
    typeof value.id === "number" &&
    typeof value.name === "string" &&
    typeof value.fullName === "string" &&
    typeof value.htmlUrl === "string" &&
    (typeof value.description === "string" || value.description === null) &&
    (typeof value.language === "string" || value.language === null) &&
    typeof value.stargazersCount === "number" &&
    typeof value.updatedAt === "string"
  );
}

function isDiscoveryResponse(
  value: unknown,
): value is GitHubRepositoryDiscoveryResponse {
  return (
    isRecord(value) &&
    (typeof value.profile === "string" || value.profile === null) &&
    Array.isArray(value.repositories) &&
    value.repositories.every(isPublicRepository) &&
      ((typeof value.nextPage === "number" &&
        Number.isSafeInteger(value.nextPage) &&
        value.nextPage > 0) ||
        value.nextPage === null) &&
    typeof value.hasMore === "boolean"
  );
}

function getErrorMessage(value: unknown): string {
  if (
    isRecord(value) &&
    typeof value.error === "string"
  ) {
    return value.error;
  }

  return "Unable to load repositories. Try again.";
}

async function requestRepositories(
  requestedProfile?: string,
  page = 1,
): Promise<GitHubRepositoryDiscoveryResponse> {
  const query = new URLSearchParams({ page: String(page) });
  if (requestedProfile) query.set("profile", requestedProfile);

  const response = await fetch(`/api/github/repositories?${query.toString()}`);
  const result: unknown = await response.json();

  if (!response.ok) {
    throw new Error(getErrorMessage(result));
  }
  if (!isDiscoveryResponse(result)) {
    throw new Error("GitHub returned an invalid repository response.");
  }

  return result;
}

function RepositoryList({
  repositories,
}: {
  repositories: PublicGitHubRepository[];
}) {
  if (repositories.length === 0) {
    return <p className={emptyBox}>No public repositories found.</p>;
  }

  return (
    <ul className="space-y-3">
      {repositories.map((repository) => (
        <li key={repository.id} className="rounded-2xl border p-4">
          <a
            href={repository.htmlUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-start justify-between gap-3 font-semibold underline-offset-4 hover:underline focus-visible:outline-4 focus-visible:outline-violet-500"
          >
            <span className="min-w-0 break-words">{repository.fullName}</span>
            <ArrowUpRight aria-hidden="true" className="mt-1 size-4 shrink-0" />
          </a>
          {repository.description && (
            <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
              {repository.description}
            </p>
          )}
          <div className="mt-3 flex flex-wrap items-center gap-3 text-xs">
            <span className="rounded-full bg-[#c3b5ff] px-2.5 py-1 font-medium text-black">
              {repository.language ?? "Unknown language"}
            </span>
            <span className="flex items-center gap-1 text-muted-foreground">
              <Star aria-hidden="true" className="size-3.5" />
              {repository.stargazersCount} stars
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function ImportRepositoryDialog({
  open,
  onClose,
}: ImportRepositoryDialogProps) {
  const [profile, setProfile] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [repositories, setRepositories] = useState<PublicGitHubRepository[]>(
    [],
  );
  const [hasLoaded, setHasLoaded] = useState(false);
  const [nextPage, setNextPage] = useState<number | null>(null);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const requestInProgress = useRef(false);

  const loadRepositories = useCallback(
    async (
      requestedProfile?: string,
      page = 1,
      append = false,
    ): Promise<void> => {
      if (requestInProgress.current) return;
      requestInProgress.current = true;

      if (append) {
        setLoadingMore(true);
      } else {
        setLoading(true);
        setRepositories([]);
        setSearchQuery("");
        setNextPage(null);
        setHasMore(false);
        setHasLoaded(false);
      }
      setError(null);

      try {
        const result = await requestRepositories(requestedProfile, page);

        if (!append) {
          setProfile(result.profile ?? requestedProfile ?? "");
        }
        setRepositories((current) => {
          if (!append) return result.repositories;

          const uniqueRepositories = new Map(
            current.map((repository) => [repository.id, repository]),
          );
          for (const repository of result.repositories) {
            uniqueRepositories.set(repository.id, repository);
          }
          return [...uniqueRepositories.values()];
        });
        setNextPage(result.nextPage);
        setHasMore(result.hasMore);
        setHasLoaded(Boolean(result.profile || requestedProfile));
      } catch (loadError) {
        setError(
          loadError instanceof Error
            ? loadError.message
            : "Unable to load repositories. Try again.",
        );
      } finally {
        requestInProgress.current = false;
        setLoading(false);
        setLoadingMore(false);
      }
    },
    [],
  );

  function handleBrowse(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void loadRepositories(profile);
  }

  function handleLoadMore() {
    if (nextPage === null || !hasMore) return;
    void loadRepositories(profile, nextPage, true);
  }

  const normalizedSearch = searchQuery.trim().toLowerCase();
  const filteredRepositories = repositories.filter((repository) =>
    `${repository.fullName} ${repository.description ?? ""} ${repository.language ?? ""}`
      .toLowerCase()
      .includes(normalizedSearch),
  );

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="flex max-h-[85vh] flex-col gap-0 overflow-hidden rounded-3xl border-2 border-black p-0 sm:max-w-xl dark:border-white [&>button]:text-black">
        <DialogHeader className="shrink-0 space-y-2 border-b-2 border-black bg-[#c3b5ff] px-6 py-6 pr-12 text-left text-black sm:px-8 sm:pr-12">
          <DialogTitle className="text-2xl font-bold tracking-tight">
            Import a repository
          </DialogTitle>
          <DialogDescription className="text-black/70">
            Browse public repositories to choose from in a future step.
          </DialogDescription>
        </DialogHeader>

        <div className="shrink-0 space-y-5 px-6 py-5 sm:px-8">
          <form onSubmit={handleBrowse} className="space-y-2">
            <Label htmlFor="github-profile">
              GitHub profile URL or username
            </Label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Input
                id="github-profile"
                type="text"
                autoComplete="url"
                placeholder="https://github.com/octocat"
                className="h-10 rounded-full px-4"
                value={profile}
                onChange={(event) => setProfile(event.target.value)}
                disabled={loading || loadingMore}
                required
              />
              <Button
                type="submit"
                className="h-10 shrink-0 rounded-full px-5"
                disabled={loading || loadingMore || !profile.trim()}
              >
                {loading ? "Loading…" : "Browse"}
              </Button>
            </div>
          </form>
        </div>

        <section
          aria-label="Public repositories"
          aria-busy={loading || loadingMore}
          className="min-h-0 flex-1 overflow-y-auto px-6 pb-6 sm:px-8 sm:pb-8"
        >
          {loading && !hasLoaded ? (
            <div role="status" className="space-y-3">
              <span className="sr-only">Loading public repositories…</span>
              {[0, 1, 2].map((item) => (
                <div
                  key={item}
                  className="h-24 animate-pulse rounded-2xl bg-muted"
                />
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {hasLoaded && repositories.length > 0 && (
                <div className="space-y-2">
                  <Label htmlFor="repository-search">
                    Search loaded repositories
                  </Label>
                  <Input
                    id="repository-search"
                    type="search"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder="Search by name, description, or language"
                    className="h-10 rounded-full px-4"
                    disabled={loading || loadingMore}
                  />
                </div>
              )}
              {error && (
                <p
                  role="alert"
                  className="rounded-2xl border border-destructive/50 p-4 text-sm text-destructive"
                >
                  {error}
                </p>
              )}
              {hasLoaded ? (
                filteredRepositories.length > 0 ? (
                  <RepositoryList repositories={filteredRepositories} />
                ) : normalizedSearch ? (
                  <p className={emptyBox}>
                    No loaded repositories match “{searchQuery}”.
                  </p>
                ) : (
                  <RepositoryList repositories={repositories} />
                )
              ) : !error ? (
                <p className={emptyBox}>
                  Enter a GitHub username to browse public repositories.
                </p>
              ) : (
                <Button
                  variant="outline"
                  className="rounded-full"
                  onClick={() => void loadRepositories(profile || undefined)}
                  disabled={loading || loadingMore}
                >
                  Try again
                </Button>
              )}
              {hasLoaded && hasMore && (
                <Button
                  type="button"
                  variant="outline"
                  className="w-full rounded-full"
                  onClick={handleLoadMore}
                  disabled={loading || loadingMore}
                >
                  {loadingMore ? "Loading…" : "Load more"}
                </Button>
              )}
            </div>
          )}
        </section>
      </DialogContent>
    </Dialog>
  );
}

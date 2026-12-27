export type PublicGitHubRepository = {
  id: number;
  name: string;
  fullName: string;
  htmlUrl: string;
  description: string | null;
  language: string | null;
  stargazersCount: number;
  updatedAt: string;
};

export type GitHubPublicApiRepository = {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  updated_at: string;
  private: boolean;
};

export type RepositoryPaginationMetadata = {
  nextPage: number | null;
  hasMore: boolean;
};

export type GitHubRepositoryDiscoveryResponse =
  RepositoryPaginationMetadata & {
    profile: string | null;
    repositories: PublicGitHubRepository[];
  };

export type GitHubApiErrorResponse = {
  error: string;
  retryAfterSeconds?: number;
};

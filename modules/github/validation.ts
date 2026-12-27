const githubUsernamePattern = /^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i;

export function parseGitHubUsername(value: string): string | null {
  const input = value.trim();
  if (!input) return null;

  let username = input;
  if (input.includes("/") || input.includes("://")) {
    try {
      const url = new URL(input.includes("://") ? input : `https://${input}`);
      const hostname = url.hostname.toLowerCase();
      if (
        url.protocol !== "https:" ||
        (hostname !== "github.com" && hostname !== "www.github.com") ||
        url.username ||
        url.password ||
        url.port ||
        url.search ||
        url.hash
      ) {
        return null;
      }

      const segments = url.pathname.split("/");
      if (
        segments[0] !== "" ||
        (segments.length !== 2 && segments.length !== 3) ||
        (segments.length === 3 && segments[2] !== "")
      ) {
        return null;
      }
      username = segments[1];
    } catch {
      return null;
    }
  }

  return githubUsernamePattern.test(username) ? username : null;
}

import { Ratelimit } from "@upstash/ratelimit";
import { redis } from "@/lib/redis";

export const githubRepositoryLimiter = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(60, "1 m"),
  analytics: true,
  prefix: "github:repository-discovery",
});
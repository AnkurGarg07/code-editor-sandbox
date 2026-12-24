import { getAllPlaygroundsForCurrentUser } from "./actions";
export type Project = Awaited<
  ReturnType<typeof getAllPlaygroundsForCurrentUser>
>[number];
import { getAllPlaygroundsForCurrentUser } from "./actions";
export type Project = Awaited<
  ReturnType<typeof getAllPlaygroundsForCurrentUser>
>[number];


export type Template =
  | "REACT"
  | "NEXTJS"
  | "EXPRESS"
  | "HONO"
  | "VUE"
  | "ANGULAR";

export type projectData={
  name:string,
  description:string,
  template:Template,
}
export type Technology = {
  id: Template;
  name: string;
  type: "Frontend" | "Backend" | "Full stack";
  description: string;
  color: string;
  features: string[];
};
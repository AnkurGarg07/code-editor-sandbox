export const routes = { start: "/dashboard", signIn: "/auth/login" };

export const navLinks = [
  { label: "Overview", href: "#features" },
  { label: "Tech stacks", href: "#stacks" },
  { label: "Pricing", href: "#" },
  { label: "Documentation", href: "#" },
  { label: "Help", href: "#" },
];

export const features = [
  { title: "Run it right here", text: "WebContainers run your frontend or backend inside the browser, with an interactive terminal beside your code." },
  { title: "Finish lines with Tab", text: "Press Ctrl + Space or double Enter for a suggestion from a local model. Press Tab to accept it." },
  { title: "Ask about your files", text: "Share a file with the AI chat to get an explanation, a refactor or help with a bug." },
];

export type TileData = { label?: string; color?: string; shape?: string };

const lime = "bg-[#c6f24e] text-black";
const blue = "bg-[#b9e3ff] text-black";
const violet = "bg-[#c3b5ff] text-black";
const coral = "bg-[#ff8f6b] text-black";
const sage = "bg-[#a9c2ab] text-black";
const sand = "bg-[#f4bd74] text-black";

const circle = "rounded-full";
const arch = "rounded-t-full";
const triangle = "[clip-path:polygon(100%_0,100%_100%,0_100%)]";

// 24 tiles: 8 columns x 3 rows on desktop
export const tiles: TileData[] = [
  { label: "React", color: blue }, { color: sage }, { color: coral, shape: triangle }, { label: "{ }" },
  { label: "Next.js", color: lime }, { color: violet, shape: circle }, { label: "Tab ⇥", color: sand }, { color: sage, shape: "rounded-br-full" },

  { color: violet, shape: "rounded-tl-full" }, { label: "Vue", color: lime, shape: circle }, { label: "Express", color: sand }, { label: ">_", color: coral },
  { color: blue, shape: "rounded-br-full" }, { label: "Hono", color: coral, shape: circle }, { label: "</>", color: blue }, { color: lime },

  { label: "Ctrl Space", color: sage }, { color: lime, shape: arch }, { label: "Angular", color: violet }, {},
  { label: "npm run dev", color: coral }, { color: sand, shape: triangle }, { color: sage, shape: circle }, { label: "Ollama", color: lime },
];
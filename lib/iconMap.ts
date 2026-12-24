import type { IconType } from "react-icons";
import {
  SiAngular,
  SiExpress,
  SiHono,
  SiNextdotjs,
  SiReact,
  SiVuedotjs,
} from "react-icons/si";

const technologyIconMap: Record<string, IconType> = {
  React: SiReact,
  Vue: SiVuedotjs,
  Angular: SiAngular,
  Express: SiExpress,
  Hono: SiHono,
  NextJs: SiNextdotjs,
};

export default technologyIconMap;

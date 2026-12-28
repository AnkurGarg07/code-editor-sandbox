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
  REACT: SiReact,
  VUE: SiVuedotjs,
  ANGULAR: SiAngular,
  EXPRESS: SiExpress,
  HONO: SiHono,
  NEXTJS: SiNextdotjs,
};

export default technologyIconMap;

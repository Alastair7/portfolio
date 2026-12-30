import type { ComponentType, SVGProps } from "react";

import EmailIcon from "../assets/icons/email.svg?react";
import GithubIcon from "../assets/icons/github.svg?react";
import GoIcon from "../assets/icons/go.svg?react";
import LinkednIcon from "../assets/icons/linkedn.svg?react";
import PostgresIcon from "../assets/icons/postgresql.svg?react";
import PythonIcon from "../assets/icons/python.svg?react";
import ReactIcon from "../assets/icons/react.svg?react";
import TypescriptIcon from "../assets/icons/typescript.svg?react";
import XIcon from "../assets/icons/x.svg?react";

const icons = {
  python: PythonIcon,
  typescript: TypescriptIcon,
  reactnative: ReactIcon,
  go: GoIcon,
  postgresql: PostgresIcon,
  react: ReactIcon,
  email: EmailIcon,
  linkedn: LinkednIcon,
  github: GithubIcon,
  x: XIcon,
};

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;
export type IconKey = keyof typeof icons;

export const getIconByKey = (iconKey: IconKey): IconComponent => {
  return icons[iconKey];
};

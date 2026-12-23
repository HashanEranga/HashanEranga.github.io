import React from "react";
import type { DomainIconKey } from "@/data/cv";
import {
  IconActivity,
  IconBarChart,
  IconBookOpen,
  IconBrain,
  IconBriefcase,
  IconCamera,
  IconCloud,
  IconCode,
  IconDatabase,
  IconEye,
  IconGraduation,
  IconLock,
  IconNetwork,
  IconServer,
  IconShieldCheck,
  IconSliders,
  IconSparkles,
} from "./Icons";

interface DomainIconProps {
  name: DomainIconKey | "book" | "graduation" | "briefcase";
  size?: number;
}

export function DomainIcon({ name, size = 18 }: DomainIconProps) {
  switch (name) {
    case "sparkles":
      return <IconSparkles size={size} />;
    case "database":
      return <IconDatabase size={size} />;
    case "brain":
      return <IconBrain size={size} />;
    case "chart":
      return <IconBarChart size={size} />;
    case "sliders":
      return <IconSliders size={size} />;
    case "server":
      return <IconServer size={size} />;
    case "cloud":
      return <IconCloud size={size} />;
    case "code":
      return <IconCode size={size} />;
    case "network":
      return <IconNetwork size={size} />;
    case "shield":
      return <IconShieldCheck size={size} />;
    case "camera":
      return <IconCamera size={size} />;
    case "lock":
      return <IconLock size={size} />;
    case "activity":
      return <IconActivity size={size} />;
    case "eye":
      return <IconEye size={size} />;
    case "book":
      return <IconBookOpen size={size} />;
    case "graduation":
      return <IconGraduation size={size} />;
    case "briefcase":
      return <IconBriefcase size={size} />;
  }
}

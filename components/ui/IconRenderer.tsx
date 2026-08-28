"use client";

import React from "react";
import * as LucideIcons from "lucide-react";
import { LucideProps } from "lucide-react";

interface IconRendererProps {
  name: string;
  className?: string;
  size?: number;
}

export const IconRenderer: React.FC<IconRendererProps> = ({
  name,
  className = "w-5 h-5",
  size,
}) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const iconsMap = LucideIcons as unknown as Record<
    string,
    React.ComponentType<LucideProps>
  >;

  const IconComponent = iconsMap[name];

  if (!IconComponent) {
    const Fallback = LucideIcons.Code2;
    return <Fallback className={className} size={size} />;
  }

  return <IconComponent className={className} size={size} />;
};

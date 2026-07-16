"use client";

import { Theme } from "@/types";

interface StudyMaterialProps {
  theme: Theme;
}

export function StudyMaterial({ theme }: StudyMaterialProps) {
  return (
    <div
      className="prose prose-slate max-w-none"
      dangerouslySetInnerHTML={{ __html: theme.content }}
    />
  );
}

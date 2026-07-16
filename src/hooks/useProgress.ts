"use client";

import { useProgressContext } from "@/app/providers";

export function useProgress() {
  return useProgressContext();
}

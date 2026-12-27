"use client";

import Clarity from "@microsoft/clarity";
import { useEffect } from "react";

export function MicrosoftClarity({ projectId }: { projectId: string }) {
  useEffect(() => {
    // Keeps local dev sessions out of the recordings.
    if (process.env.NODE_ENV === "production" && projectId) {
      Clarity.init(projectId);
    }
  }, [projectId]);

  return null;
}

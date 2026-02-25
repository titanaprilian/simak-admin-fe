"use client";

import { facultyManagementConfig } from "../config/facultyManagement";

export function FacultyViewSkeleton() {
  const AvatarIcon = facultyManagementConfig.avatarIcon;

  return (
    <div className="space-y-4">
      <div className="flex flex-col items-center gap-2 py-2">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-branding-dark">
          <AvatarIcon className="h-7 w-7 text-white" />
        </div>
      </div>

      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="flex items-center gap-3 rounded-lg border p-3"
          >
            <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary/10">
              <div className="h-4 w-4 animate-pulse rounded-full bg-muted" />
            </div>
            <div className="flex-1">
              <div className="h-3 w-12 animate-pulse rounded bg-muted" />
              <div className="mt-1 h-4 w-24 animate-pulse rounded bg-muted" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

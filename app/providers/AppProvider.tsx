"use client";

import { ReactNode, useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthProvider } from "@/features/auth";
import { PermissionsProvider } from "@/features/rbac/context/PermissionsProvider";
import { I18nProvider } from "./I18nProvider";
import { ThemeProvider } from "./ThemeProvider";
import { TooltipProvider } from "@/components/ui/tooltip";

/**
 * AppProviders component that wraps the application with necessary context providers.
 *
 * Provides:
 * - React Query client for data fetching
 * - Auth context for authentication state
 * - Permissions context for RBAC permission checking
 * - I18n context for translations
 * - Theme context for dark/light mode
 * - Tooltip context for UI tooltips
 *
 * React Query configuration:
 * - staleTime: 60s - Data is considered fresh for 60 seconds
 * - refetchOnWindowFocus: false - Don't refetch when window gains focus
 *
 * @example
 * <AppProviders>
 *   <YourApp />
 * </AppProviders>
 */
export function AppProviders({ children }: { children: ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000,
            refetchOnWindowFocus: false,
          },
        },
      }),
  );

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider>
          <PermissionsProvider>
            <I18nProvider>
              <TooltipProvider>{children}</TooltipProvider>
            </I18nProvider>
          </PermissionsProvider>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

"use client";

import Image from "next/image";
import { authConfig } from "@/features/auth/config/auth";
import { useTranslations } from "@/lib/i18n/useTranslation";

interface LoginBrandingProps {
  logoUrl?: string;
}

export function LoginBranding({ logoUrl = "/unmuh.png" }: LoginBrandingProps) {
  const t = useTranslations();

  return (
    <div className="text-center px-4 relative z-10">
      <div className="relative w-32 h-32 mx-auto mb-6 p-2 bg-white rounded-2xl shadow-2xl flex items-center justify-center">
        <Image
          src={logoUrl}
          alt="Logo"
          width={100}
          height={100}
          className="object-contain"
          priority
        />
      </div>
      <h1 className="text-4xl font-extrabold tracking-tight text-white drop-shadow-lg">
        {t(authConfig.systemNameKey)}
      </h1>
      <p className="mt-2 text-xl font-medium text-white/90 drop-shadow-md">
        {t(authConfig.systemSubtitleKey)}
      </p>
      <p className="mt-4 text-base text-white/70 max-w-lg mx-auto leading-relaxed">
        {t(authConfig.systemDescriptionKey)}
      </p>
      <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20">
        <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
        <span className="text-sm text-white/80">
          {t(authConfig.systemStatusKey)}
        </span>
      </div>
    </div>
  );
}

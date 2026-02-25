import { LoginForm, LoginBranding } from "@/features/auth";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen">
      <div className="hidden md:flex flex-1 items-center justify-center bg-branding-dark text-branding-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/2 translate-y-1/2 blur-3xl"></div>
        </div>
        <LoginBranding logoUrl="/unmuh.png" />
      </div>
      <div className="flex-1 flex items-center justify-center bg-grid px-4 py-12">
        <div className="md:hidden mb-8">
          <LoginBranding logoUrl="/unmuh.png" />
        </div>
        <LoginForm />
      </div>
    </div>
  );
}

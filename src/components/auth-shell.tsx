import type { ReactNode } from "react";

export function AuthShell({
  title,
  description,
  children,
  wide = false,
}: {
  title: string;
  description: string;
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <main className="flex min-h-[60vh] flex-1 items-center justify-center bg-zinc-50 px-4 py-10 sm:py-14">
      <div
        className={`w-full space-y-6 rounded-2xl bg-white p-6 shadow-lg sm:p-8 ${
          wide ? "max-w-2xl" : "max-w-md"
        }`}
      >
        <div className="space-y-1 text-center">
          <h1 className="text-balance text-2xl font-semibold text-zinc-900">
            {title}
          </h1>
          <p className="text-pretty text-sm text-zinc-500">{description}</p>
        </div>
        {children}
      </div>
    </main>
  );
}


'use client'

import React, { lazy, Suspense } from "react";

const LoginPage = lazy(() => import("./login/page"));

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <Suspense fallback={<div>Loading Login Page...</div>}>
        <LoginPage />
      </Suspense>

    </div>
  );
}

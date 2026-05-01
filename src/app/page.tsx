"use client";

import { useOrganization } from "@clerk/nextjs";

export default function Home() {
  const { organization } = useOrganization();
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      {organization?.imageUrl}
    </div>
  );
}

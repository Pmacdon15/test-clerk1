# Clerk Reproduction: `query.isFetched is not a function`

This repository is a minimal reproduction of a `TypeError` encountered when using Clerk with React 19 and Next.js 16.

## The Error

```text
Runtime TypeError
query.isFetched is not a function

src/app/page.tsx (6:44) @ Home

  4 |
  5 | export default function Home() {
> 6 |   const { organization } = useOrganization();
    |                                            ^
  7 |   return (
  8 |     <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
  9 |       {organization?.imageUrl}
```

## Versions

- **Next.js**: `16.2.4`
- **React**: `19.2.4`
- **@clerk/nextjs**: `7.2.9`

## Reproduction Steps

1.  Initialize a Next.js project with the versions listed above.
2.  Wrap the application in `<ClerkProvider>` in `src/app/layout.tsx`.
3.  Use the `useOrganization()` hook in a client component (e.g., `src/app/page.tsx`).
4.  Observe the runtime error in the browser console/overlay.

## Context

The error appears to originate from an internal query mechanism within the Clerk SDK when attempting to access the `organization` object. This may be related to compatibility issues with the React 19 compiler or specific internal changes in the Next.js 16 runtime environment.

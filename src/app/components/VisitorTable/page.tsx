// This file previously contained the client `VisitorTable` component and was
// accidentally named `page.tsx`, which made Next.js treat it as a route and
// attempt to prerender it (causing the build error when `initialLogs` was
// undefined). The actual client component has been moved to
// `VisitorTable.tsx`. Keep this stub to avoid accidental prerender runtime
// errors and to make the route harmless.

export default function Page() {
  return null;
  
}
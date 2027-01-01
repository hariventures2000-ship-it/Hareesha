export const techLayers = [
  { layer: "Interface", note: "What people see and touch", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "React Native", "GSAP", "Three.js"] },
  { layer: "Application", note: "Rules, workflows and APIs", items: ["Node.js", "Python", "REST", "GraphQL", "Webhooks"] },
  { layer: "Data", note: "Storage, search and files", items: ["PostgreSQL", "Supabase", "Redis", "Object storage"] },
  { layer: "Cloud", note: "Hosting, delivery and monitoring", items: ["Vercel", "AWS", "Docker", "GitHub Actions", "Sentry"] },
] as const;

/** Which technologies light up for each kind of build on the homepage. */
export const techByBuild: Record<string, string[]> = {
  "A website": ["React", "Next.js", "TypeScript", "Tailwind CSS", "GSAP", "Three.js", "Vercel"],
  "A mobile app": ["React Native", "TypeScript", "Node.js", "REST", "PostgreSQL", "Supabase", "Sentry"],
  "An online store": ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Webhooks", "PostgreSQL", "Redis", "Object storage", "Vercel"],
  "Internal software": ["React", "TypeScript", "Node.js", "Python", "GraphQL", "PostgreSQL", "Redis", "AWS", "Docker", "GitHub Actions", "Sentry"],
};

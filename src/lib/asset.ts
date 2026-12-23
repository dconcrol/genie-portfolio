const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Prefix a /public path with the deployment base path. */
export function asset(path: string) {
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

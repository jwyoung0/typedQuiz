export function resolvePageRoute(pathname) {
  const normalizedPath =
    pathname.length > 1 && pathname.endsWith("/")
      ? pathname.slice(0, -1)
      : pathname;

  if (normalizedPath === "/") {
    return { type: "list" };
  }

  const match = normalizedPath.match(/^\/sets\/([^/]+)$/);

  if (!match) {
    return { type: "not-found" };
  }

  try {
    const setId = decodeURIComponent(match[1]);

    return setId
      ? { type: "set", setId }
      : { type: "not-found" };
  } catch {
    return { type: "not-found" };
  }
}

/** Content paths are written like "images/x.jpg"; make them absolute so they work on every page. */
export function assetUrl(path: string): string {
  if (!path || /^(https?:|mailto:|\/|#)/.test(path)) return path;
  return "/" + path;
}

export function projectUrl(p: { id: string }): string {
  return "/projects/" + encodeURIComponent(p.id) + "/";
}

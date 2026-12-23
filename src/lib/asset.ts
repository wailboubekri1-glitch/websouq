// Relative asset path so images load on websouq.dz and on a GitHub Pages subpath.
export function assetPath(path: string): string {
  return path.replace(/^\//, '');
}

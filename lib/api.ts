export const api = "http://localhost:8080";

export function getImageUrl(path: string) {
  return `${api}/${path}`;
}
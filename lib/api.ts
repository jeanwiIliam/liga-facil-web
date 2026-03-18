export const api = process.env.NEXT_PUBLIC_API_URL;

export function getImageUrl(path: string) {
  return `${api}/${path}`;
}
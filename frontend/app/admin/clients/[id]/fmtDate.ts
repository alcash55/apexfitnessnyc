export function fmtDate(value: string): string {
  return new Date(value).toLocaleDateString();
}

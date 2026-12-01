export function formatTime(seconds: number) {
  const shown = seconds <= 0 ? 0 : Math.ceil(seconds - 1e-4);
  const secs = shown % 60;
  return `${Math.floor(shown / 60)}:${secs.toString().padStart(2, "0")}`;
}

export function cookieCountLabel(count: number) {
  return `${count} ${count === 1 ? "cookie" : "cookies"}`;
}

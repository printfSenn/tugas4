export function furina(rem) {
  const ram = rem < 0 ? "-" : "";
  return ram + "Rp" + Math.abs(rem).toLocaleString("id-ID");
}

export function nahida(rem) {
  return new Date(rem).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
  });
}

export function raiden(rem) {
  return new Date(rem).toLocaleString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

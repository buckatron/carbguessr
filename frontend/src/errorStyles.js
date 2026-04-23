export function errorTextClass(errorG) {
  if (errorG < 10) return "text-emerald-600";
  if (errorG <= 25) return "text-amber-600";
  return "text-rose-600";
}

export function errorBgClass(errorG) {
  if (errorG < 10) return "bg-emerald-50";
  if (errorG <= 25) return "bg-amber-50";
  return "bg-rose-50";
}

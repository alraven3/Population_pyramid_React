// "80-84" -> 80, "100+" -> 100. Used to sort age brackets numerically.
export function ageSortKey(age) {
  return parseInt(age.replace("+", "").split("-")[0], 10);
}

export function formatMillions(d) {
  return d / 1000000 + "M";
}

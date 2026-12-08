const fullNamePattern = /^[\p{L}\p{M} .-]+$/u;

export function validateFullName(value) {
  const name = String(value || "").trim();
  const characterCount = typeof Intl.Segmenter === "function"
    ? [...new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(name)].length
    : Array.from(name).length;

  return characterCount >= 2 && characterCount <= 50 && fullNamePattern.test(name) && /\p{L}/u.test(name);
}

export function getDisplayName(user) {
  return user?.name?.trim() || user?.email?.split("@")[0] || "User";
}

function firstGrapheme(value) {
  if (typeof Intl.Segmenter === "function") {
    return [...new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(value)][0]?.segment || "";
  }
  return Array.from(value)[0] || "";
}

export function getNameInitials(name) {
  const words = String(name || "").trim().split(/\s+/).filter(Boolean);
  if (!words.length) return "U";
  if (words.length === 1) return firstGrapheme(words[0]).toLocaleUpperCase();
  return `${firstGrapheme(words[0])}${firstGrapheme(words.at(-1))}`.toLocaleUpperCase();
}

export function getFirstName(name) {
  return String(name || "").trim().split(/\s+/).filter(Boolean)[0] || "";
}
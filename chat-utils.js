// Shared, dependency-free helpers for browser rendering and local verification.
(function (root) {
  function escapeText(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[char]);
  }
  function isCourseQuery(message) {
    return /\b(?:courses?|ug|pg)\b/i.test(String(message)) ||
      /பாடப்பிரிவு|படிப்புகள்|படிப்புகள் என்ன/.test(String(message));
  }
  const utils = { escapeText, isCourseQuery };
  if (typeof module !== "undefined" && module.exports) module.exports = utils;
  else root.ChatUtils = utils;
})(typeof globalThis === "undefined" ? this : globalThis);

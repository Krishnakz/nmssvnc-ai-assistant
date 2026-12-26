const { test } = require("node:test");
const assert = require("node:assert/strict");
const { escapeText, isCourseQuery } = require("./chat-utils.js");

test("escape dynamic user and AI text rather than creating markup", () => {
  assert.equal(escapeText('<img src=x onerror="example()">'), '&lt;img src=x onerror=&quot;example()&quot;&gt;');
  assert.equal(escapeText("A & B"), "A &amp; B");
});
test("English and Tanglish course intent", () => {
  ["What courses are offered?", "enna course iruku", "UG", "PG courses"].forEach(value => assert.equal(isCourseQuery(value), true));
});
test("Tamil course intent", () => assert.equal(isCourseQuery("படிப்புகள் என்ன"), true));
test("unrelated terms do not falsely match UG/PG substrings", () => {
  ["suggest scholarships", "What is the hostel?", "debug help"].forEach(value => assert.equal(isCourseQuery(value), false));
});

import assert from "node:assert/strict";
import test from "node:test";
import { readMeetingIndex, renderIndex } from "./build-meetings-index.mjs";

const docs = (...pages) => ({
  navigation: {
    tabs: [
      { tab: "Docs", pages: ["meetings/2027/01/01"] },
      {
        tab: "Meetings",
        pages: ["meetings/index", { group: "Meetings", pages }],
      },
    ],
  },
});

const note = (title, fields = "") =>
  `---\ntitle: "${title}"\n${fields}---\n\nFull meeting notes.\n`;

test("builds one newest-first update per published page with stable same-day order", () => {
  const first = "meetings/2026/12/17/varial";
  const second = "meetings/2026/12/17";
  const older = "meetings/2026/11/19";
  const sources = new Map([
    [first, note("Varial", "description: Folded summary\n")],
    [second, note("2026-12-17")],
    [older, note("2026-11-19")],
  ]);
  const entries = readMeetingIndex(
    docs(older, first, second, older),
    (route) => {
      assert.ok(sources.has(route));
      return sources.get(route);
    },
  );
  assert.deepEqual(
    entries.map(({ route }) => route),
    [first, second, older],
  );
  const output = renderIndex(entries);
  assert.match(output, /^---\n[\s\S]*?\nrss: true\n/);
  assert.match(output, /label="2026-12-17: Varial".*date: "2026-12-17"/);
  assert.ok(output.includes(`[Read the meeting notes](/${first})`));
  assert.ok(
    output.includes(
      `[Read as Markdown](https://developers.stellar.org/${first}.md)`,
    ),
  );
  assert.doesNotMatch(output, /Full meeting notes/);
});

test("keeps summaries literal and does not advertise drafts or hidden notes", () => {
  const notes = {
    "meetings/2026/11/19": note(
      "2026-11-19",
      "description: >\n  R&D <Badge>\n  {version} [links]\n",
    ),
    "meetings/2026/11/20": note("2026-11-20", "draft: true\n"),
    "meetings/2026/11/21": note("2026-11-21", "hidden: true\n"),
  };
  const text = renderIndex(
    readMeetingIndex(docs(...Object.keys(notes)), (route) => notes[route]),
  );
  assert.match(
    text,
    /R&amp;D &lt;Badge&gt; &#123;version&#125; &#91;links&#93;/,
  );
  assert.doesNotMatch(text, /11-20|11-21/);
});

test("rejects invalid dates, missing frontmatter, and duplicate labels", () => {
  assert.throws(
    () => readMeetingIndex(docs("meetings/2026/02/30"), () => note("February")),
    /Invalid meeting date/,
  );
  assert.throws(
    () => readMeetingIndex(docs("meetings/2026/02/28"), () => "# No metadata"),
    /Missing frontmatter/,
  );
  assert.throws(
    () =>
      readMeetingIndex(
        docs("meetings/2026/02/28", "meetings/2026/02/28/protocol"),
        () => note("2026-02-28"),
      ),
    /Duplicate meeting label/,
  );
});

test("retains historical published dates and labels when a title differs from its route", () => {
  const entries = readMeetingIndex(docs("meetings/2024/08/22"), () =>
    note("2024-08-23"),
  );
  assert.equal(entries[0].date, "2024-08-23");
  assert.equal(entries[0].label, "2024-08-23");
  assert.equal(entries[0].route, "meetings/2024/08/22");
});

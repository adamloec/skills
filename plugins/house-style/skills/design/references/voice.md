# Voice

What the interface says. The words are part of the design: short, factual, and the same
everywhere.

## Principles

- **Facts from the data.** Titles, summaries and status lines are built from real fields: counts,
  names, outcomes, times. "12 tool calls", "3 to review", "last run 2h ago".
- **No characterization the system cannot know.** If a label needs a judgement about what something
  *is* ("read-only", "risky", "smart"), leave it out. No decorative verbs ("Crunching…",
  "Deploying magic…"). Name things as they are called.
- **Sentence case** for everything: titles, buttons, tabs, menu items, column labels (the
  uppercase is CSS, the source text is sentence case).
- **Say the thing; don't apologize.** "Couldn't archive this run." not "Oops! Something went
  wrong :(".
- **One vocabulary.** A state has one word across the whole app — if it is "Live" in a list it is
  "Live" in the header, the legend and the filter chip, never "Deployed" or "Active" elsewhere.
  Shared wording lives in one module every surface imports.
- **The person is "you"** where needed, the product is never "I" or "we".

## By slot

| Slot | Shape | Example |
|---|---|---|
| index title | plural noun | "Projects" |
| index description | one sentence: what this page is for | "Everything your team is building, and where each one stands." |
| detail back link | "All" + the list | "All runs" |
| meta line | facts in reading order, no verbs where a noun works | "Data team · v14 · 1,204 rows · started 2 min ago" |
| primary action | verb + noun | "New project", "Deploy", "Invite people" |
| dialog title | verb + noun | "New project", "Delete project" |
| dialog submit | the verb again | "Create project"; pending "Creating…" |
| cancel | "Cancel" | |
| tab | noun, with a count when it holds things | "Overview", "Steps 12", "Settings" |
| eyebrow | noun phrase | "Recent activity", "Structure", "Danger zone" |
| field label | noun | "Active version", "Environment" |
| first run title | "No" + plural + "yet" | "No projects yet" |
| first run line | how to make it stop being empty, or who can | "Create your first project to start tracking work." / "Ask an admin for the Builder role to create one." |
| no matches | "No" + plural + "match your search." + "Clear filters" | "No projects match your search." |
| empty well | one short sentence ending in a full stop | "No runs yet." |
| destructive confirm | the name in quotes, the consequence, the irreversibility | `"Churn report" will be permanently deleted. This can't be undone.` |
| danger zone line | what it does and what it can't undo | "Existing runs stay readable; no new runs can start." |
| setting row | the state as a sentence + what it means | "Project is paused" / "No new runs are started. Resume to start them again." |
| toast | past tense, the noun | "Project duplicated", "Invite sent" |
| error | what failed, plainly | "Couldn't open this run." + "Nothing in it is lost." |
| disabled reason | who can, or why not | "Only an admin can delete this." |
| hint under a field | what goes in it, when it isn't obvious | "Used in links. Lowercase letters and dashes." |

## Numbers and time

- Counts are bare numbers in mono; a unit follows in words: "1,204 rows", "12 steps", "3 tools".
  Singular when one: "1 run".
- Percentages are rounded: "98%" (one decimal only where it matters, "99.4%").
- Durations compact: "820ms", "4.2s", "3m 12s". Costs with their currency: "$1.24".
- Times on rows are relative ("2h ago", "just now", "yesterday"); exact timestamps go in tooltips
  and detail fields. All times are in the viewer's time zone.
- Versions are "v14". Ids are shortened and mono.
- An absent value is `—`, never "N/A", "null", "none" or blank.
- "Never" for a thing that has not happened yet: "Last run: Never".

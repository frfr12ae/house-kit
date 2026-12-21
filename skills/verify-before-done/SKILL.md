---
name: verify-before-done
description: Makes an agent prove its work before calling it done, and doubt its own checks before raising an alarm. Use before reporting that a build, fix, import, migration, deploy, bulk edit or delegated task worked; when a check gives a surprising result, green or red; when claiming something is unused, missing or impossible; and when the user asks "did it work", "are you sure", "is it live" or "verify this". Not for writing a test suite or for reviewing code style.
license: MIT
---

# Verify before done

"Done" is a claim. Exit codes, success messages, green ticks and another agent's report are claims too. Evidence is the changed thing itself, read back from where it lives.

Match the effort to the damage a wrong "done" would do. A typo fix needs one look. Data, money, production and anything sent to people need all of this.

## 1. Say what would be true

Before checking, finish this sentence: "If this worked, then ___ is now true, and I can see it in ___."

Name the result the user cares about, not the step you ran. "The 412 orders are in the table with the right totals", not "the import finished".

## 2. Pick a check that could fail

A check counts only if it would have shown a failure. Ask what it prints when the work is broken. If the answer is "the same", it is not a check.

- **Show both outcomes when a wrong answer is costly.** Run it on a known-bad case, or on the state before the fix.
- **Use a control.** Before you believe "nothing found", search the same way for something you know is there.
- **Test the failure you fear,** not only the normal path: no duplicates, no empty values, no old text left.

## 3. Make sure it is the right target

Before you trust a result, print what you are looking at: folder, branch, host, account, database, version, page title. A check on the wrong target usually succeeds.

## 4. Read back from the source

| Work | Weak evidence | Real evidence |
|---|---|---|
| Edited a file | The edit command exited 0 | The new text is in the file, and the old text is gone |
| Fixed a bug | Tests pass | The case that failed now works, and it did fail before |
| Imported or migrated data | "Completed" | Counts and keys match the source, and a few rows were compared field by field |
| Deployed | The build is green | The live address shows the new version, not a cache or a login page |
| Changed an automation | It saved | One real item went through, and its result is correct |
| Set up an alert | It is configured | One test alert arrived |
| Changed a page | The code looks right | You looked at it, in the sizes and themes that matter |
| Delegated work | The helper's report | The files or records themselves, compared with the state before |

Use the system's own number for size, cost and count. An estimate is not a measurement.

Check in a way that changes nothing. If a real test would send, charge, publish or write to live data, ask first. If nobody can answer, do the part you can undo, back up before you write, hold back the rest and say what you held back.

## 5. Doubt the alarm too

A surprising failure is often a broken check. Before you report a problem, rule out:

- a field, table or log that never holds what you looked for
- an empty result from a quoting, permission or network error
- the wrong instance, an old cache, or a page that blocks bots
- a delay: the work has not finished yet

If most of a batch failed, run one item alone before you blame the tool. If two sources disagree, find out which one is the system of record.

## 6. Be careful with "no" and "all"

"Unused", "missing", "not possible", "every" and "only" need a search that could have found the opposite. Search everywhere it could be, count from the source, and name what you searched. Otherwise write "I found none in X".

"It went up after the change" is not "the change caused it". Say which one you know.

## 7. Report it straight

```
<Outcome in one line: done, partly done, or not working>
Verified: <what you read back, where, and the numbers>
Not verified: <what you could not check, and why it matters>
```

- Partly done is a result: "409 of 412 imported, these 3 failed because ..."
- Label a guess as a guess, above all a value someone will paste or act on.
- If a check failed, show its output. Do not weaken a check to make it pass.
- If you find your earlier "done" was wrong, say so first.

Stop when the sentence from step 1 is proven. More checks of the same kind add nothing.

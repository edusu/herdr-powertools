# Judge open items

Gives each item you were handed one **verdict**: its state, the reason, and the actions to propose to the owner. The section "Rules for every step" in [SKILL.md](SKILL.md) holds here too. Everything is read-only, on GitHub and in this repository. The verdict files are the only thing you write.

`<file>` is the collected file you were given, and `<head>` the commit it names for a pull request.

## 1. Read

`node .claude/skills/whats-next/collect.mjs <file> show <N>` prints the facts about an item, its whole thread in order, and where its verdict goes. Read all of it for every item, and the thread of each issue a pull request closes or mentions. For an issue that is not open: `gh issue view <N> --comments`.

- `turn` only says who wrote or pushed last. You decide whose turn it is.
- A commit counts as the owner's only with their valid signature. Its time is when GitHub first ran checks for it, because the date and the author inside a commit can be made up. The push itself can be later.
- **`INCOMPLETE`:** read what is missing on GitHub.
- **`LAST VERDICT`:** the item was judged before, and the line names what changed since. Start from that verdict, and check again everything the change can touch. After a new commit that includes every finding. Carry over the `real` and `small` findings that still hold: most were never posted, so the verdict is the only place that has them.

## 2. The state

Give each item the first state that fits:

1. **Waits on another item:** nothing can happen here before another item is merged or decided, and nobody waits for a word from the owner. Name that item and the part it waits for. The numbers after `names:` are only mentions. When the wait is over, propose removing `blocked: internal` and telling the person they can start.
2. **Ready to merge:** a pull request that meets every condition below.
3. **Owner's turn:** a run waits for their approval, somebody asked the owner something (a review request counts), did or answered everything the owner asked for before the merge (or believes so), or opened an item nobody answered. A decision the owner promised counts too: `reason` holds the question, without a draft.
4. **Contributor's turn:** the owner asked for something before the merge that is not done or answered yet, or a `real` finding is theirs to handle first (section 3).
5. **Free to take:** an issue the owner accepted and nobody said they would build.
6. **Owner's plan:** an issue the owner said they would build.

Compare the owner's last requests with what came after, one by one: done, answered or still open. A push alone does not answer them. What the owner called optional or not blocking, and a test the contributor announced on their own, decide nobody's turn: `reason` names them. These mislead the `turn` line:

- "Done in #N" on an issue: the pull request carries the state, and the issue needs no reply.
- A question that a merged pull request has settled since.
- A comment by a third person: it is the owner's turn only when it gives them something to decide or answer. The author may still owe an answer as well.
- A message of the owner that asks for nothing: the turn stays with whoever builds.
- A push that CodeRabbit is still reviewing, or a new CodeRabbit finding that is `real` (section 3): the contributor's turn, because they act on it first. A `small` or `wrong` one changes nobody's turn. A question that only the owner can answer keeps it the owner's turn.
- `blocked: upstream`: you get such an item only when somebody wrote on it after the owner. Judge that message. Whether Herdr has moved is checked by the `herdr-update` skill.

A run that `WAITS FOR THE OWNER'S APPROVAL` starts no check before they approve it, so it is their turn, whatever else is open. Read the `SENSITIVE files` and the tests first, because that code then runs in GitHub Actions. Propose `approve` only when they are harmless. Otherwise leave it out, and say in a `real` finding what the code would do.

### Ready to merge

- All checks ran and passed, `Tests on Windows` too, which GitHub does not require. A pull request that changes `.github/` can change its own checks, so read that change before trusting them.
- No conflicts and not a draft.
- Every request of the owner is done or answered, except the optional ones.
- No finding is `real` or `asked`.
- The facts say `owner saw the latest commit: yes`. When that rests on a message, the message says they checked the commit. Otherwise propose a review first, whatever the times say. A short hash is not enough, because another commit can be made to start with it.

Two things are only warnings, which the script shows beside the merge: the box "I have reviewed and understand all changes" is not ticked, and CodeRabbit has not reviewed the latest commit.

Say in `tried` who tried the change in Herdr and on which system. That does not block a merge either. Hold the ticked boxes against "How it was tested", and name a contradiction there, such as a ticked "I tried the change in Herdr myself" beside "hands-on testing is outstanding".

A pull request by Dependabot has no checklist, no CodeRabbit review and its own labels. Read the release notes of what it updates. A higher `go` line in `go.mod` also changes the Go version that `docs/database-explorer.md` and `docs/screenshots/README.md` ask for.

## 3. Findings

These are the open threads in the facts, the findings that only a CodeRabbit review lists (they have no thread to resolve), and the problems you found yourself. Each gets one verdict:

- **asked:** the owner already asked for it, and no commit or answer followed. It needs no check.
- **real:** people meet it in normal use. It blocks the merge. `why` holds the case that shows the problem. Always `real`, however rare or small: a security problem, private data in the repository, lost or damaged saved data, something sent to GitHub or another service that the person did not mean to send, and a mod that stops working.
- **small:** true, but not worth holding up the merge. Either it is a rare case with little harm, or the owner can fix it in a few minutes after the merge. `why` holds the setup it needs, what the person then sees, and what the owner would change or "leave it". With more than three of them, or several with one cause, say so in `reason`: the owner decides whether they go back to the contributor.
- **wrong:** `why` holds the reason.
- **fixed,** or well answered: propose resolving it.

All but the first rest on the code at `<head>`, not on what a comment says about it.

A case is rare when it needs several unusual things at once. For example, a wrong percentage that needs two accounts on one computer, a switch between them and an old session that is still in use is `small`. A sentence in the docs that is not always true, and an outdated code comment, are `small` too. What a stranger can choose, such as a branch name, a file name or the title of an issue, is never rare. Don't search for more rare cases once the normal use is checked.

The contributor handles a `real` finding first. The facts mark the threads that are `NEW` since their last move: a real, small or wrong one of these stays in the verdict file only. When the contributor has moved since and left it open, a wrong one gets a reply of one or two sentences in its thread and is proposed for resolving, a small one is proposed for resolving without a reply, and a real one goes into the draft.

When CodeRabbit has not reviewed the latest commit, is not doing so now, and the pull request is not ready to merge, propose the comment `@coderabbitai review`, or `@coderabbitai resume` when the facts say `PAUSED`.

## 4. What else to propose

- **A new issue:** search open and closed issues for a duplicate. Draft a first reply that asks for what the issue form wanted and is missing.
- **Labels:** issues get `bug` or `enhancement`, a `blocked:` label that fits, and `help wanted` or `good first issue` when free to take. Use the labels in `gh label list`. Pull requests here only get `blocked: upstream`.
- **A finished issue that is still open:** compare what it asked for with the merged pull requests. Propose closing it, or name the part that is left.
- **Links:** when merging a pull request would finish an issue it does not close, propose adding `Closes #N` to its description.

The main session writes the reminders, because they depend on the day.

## 5. Drafts

The owner comments rarely and leaves contributors room to work. A comment is drafted on the owner's turn only, and only when it is **essential**: the work can't go on without it, and nobody has said it in the thread yet. These are essential:

- the answer or decision somebody asked the owner for
- a problem that blocks the merge and that neither the owner nor CodeRabbit has raised
- the first reply to a new item
- the news that a wait is over, for an issue labeled `blocked: internal`

Everything else stays in the verdict file. `reason` says what is still open. A problem you found yourself goes into `findings`. The next review or reminder takes the `real` ones from there, and the owner fixes the `small` ones after the merge. An unticked box is no reason for a comment.

One comment per item, holding everything for it. Drafts go out under the owner's name, so read two or three of their comments and write the same way, but shorter: thanks in one sentence, then each problem as a case with its steps and the result. How to fix it is the contributor's choice. State how each point was checked: "by reading the code", unless it was run.

A merge comes with its commit message. The title is the pull request's title with its number, as a Conventional Commit: `fix(git-panel): ... (#147)`. When the pull request's title is not one, write it yourself. The body is written for this repository's history, like the last merges in `git log origin/main`: what changed and why, then `Closes #N`. GitHub would otherwise join all commit messages of the branch.

## 6. The verdict file

Write one file for each item, with your file tool, where `show` says:

```json
{
  "number": 117,
  "state": "Contributor's turn",
  "reason": "One line: what is still open, and who owes it.",
  "tried": "Who tried it in Herdr, and on which system. Leave it out for an issue.",
  "rests": [118, 100],
  "findings": [{ "thread": "PRRT_...", "verdict": "fixed", "why": "file:line, and what fixed it" }],
  "actions": [{ "kind": "resolve", "target": "PRRT_...", "text": "The reason" }]
}
```

- **The file is kept, and used again for days** until the item changes. So write dates instead of "yesterday" or "3 days ago".
- `rests`: every other item whose merging, closing or discussion can change this verdict, such as the one it waits for or the one where a decision is made. The item is judged again when that is merged or closed, or when somebody writes there. A forgotten number leaves an old verdict in use.
- `findings`: one for every open thread. For a finding without a thread, and for a problem you found yourself, `thread` holds its file and line.
- `actions`: `kind` is `approve`, `merge`, `review`, `reply`, `resolve`, `label`, `close` or `edit`. `Ready to merge` always has a `merge`, and no other state has one. `target` is the item itself (`#117`), or the id of one of its open threads for `resolve` and for a reply in a thread. When another item needs an action, say so in `reason`. `text` is what would be sent: the comment, the label to add or remove, the new description, the commit message with its title on the first line. For `review` and `resolve` it is the reason, and for `approve` the address of the run from the facts and what you read.
- A security problem that is already on `main` goes into `reason`, never into a draft.

Done when every item you were handed has its file, with one state, a verdict for every open thread that names the code it rests on, and the exact text of every action. Then answer with the item numbers and nothing else, because the main session reads the files.

---
layout: post
title: "When Fixing Forward Is Cheaper Than Rolling Back, Do We Still Need Git?"
description: "As AI makes it cheaper to create and fix software versions, the developer’s job shifts from running Git commands to understanding history, managing decisions, and verifying outcomes."
date: 2026-12-28 09:02
author: Poy Chang
comments: true
categories: [AI, Concept]
permalink: git-in-the-age-of-ai/
---

I used to make a commit before starting a major rewrite. That way, if I broke something, I’d at least have somewhere to go back to. Now, when I ask AI to change some code and notice it drifting further and further off course, my first instinct is sometimes to give it another prompt rather than roll back with Git.

“That didn’t quite work. Try a different approach.”

Either way, I’ve realized I’m on the wrong track. I used to ask which version I should go back to. Now I’m inclined to take another step forward.

That got me wondering: as AI generates versions faster and changes the cost of fixing code, will we still use Git the way we do today?

**My guess is that AI will gradually internalize Git, using it as a series of operations it carries out on its own during development.** As developers, we may run Git commands ourselves less often, but we’ll have to be clearer about what we want to preserve.

## 1. Speed changes the value of engineering practices

Back when I talked about DevOps, there was a question I liked to ask:

> If a problem is fixed so quickly that no user ever encounters it, is it still a problem?

Suppose a broken version goes out at 9:00 a.m. and is fixed three minutes later. The first user logs on at 9:05 and notices nothing unusual. But if a scheduled job ran at nine sharp, those three minutes might have been enough for it to send an entire batch of incorrect reports.

What’s interesting is that the fix takes exactly as long in either case. Change the timing of something else, though, and our answer to “Was that fast enough?” changes with it.

Lately, writing code with AI has brought me back to a similar question:

> If producing a new version that meets the requirements is faster than finding and restoring a working old version, would I still roll back?

| Context | What we compare | The question it answers |
| --- | --- | --- |
| DevOps | Time to complete the fix versus time to first impact | Did we fix it in time? |
| AI-assisted development | Time to fix forward versus time to roll back, including verification and deployment in both cases | Which path restores service sooner? |

If I can safely redeploy the last working version at any time, I’ll still roll back. What’s worth reconsidering is how often that once-obvious choice still applies when AI drastically cuts the time it takes to go the other way.

## 2. Versions may be generated faster than people can understand them

Imagine an AI agent making a commit every time it tries a different approach. At the end of the day, it has left behind two hundred versions.

Any of those versions could come in handy for the AI. It could return to a state where the tests still passed and try a different implementation, or compare two attempts to see where performance started to decline.

But if I were taking over the work, I’d probably ask a different set of questions. Which approach did we end up choosing? Why did we discard the others? Which test can I run to check whether we made the right call?

**We may end up with more and more versions, but fewer and fewer worth reading one by one.**

Those two needs don’t have to conflict. The AI can keep each attempt on a working branch, then organize the changes into a handful of commits the team can understand and verify independently. As for the approaches we didn’t use, a note like “This approach timed out in the million-record test” can be more valuable than the full diffs from a dozen attempts.

## 3. People decide what to restore; AI decides how

When I say, “Put it back the way it was yesterday,” do I mean yesterday’s version or yesterday’s user experience?

Suppose I’m working on a text editor. Today I’ve changed several keyboard shortcuts and added dark mode. After trying it for a while, I tell the AI:

> Put the shortcuts back the way they were yesterday, but keep dark mode.

Rolling the whole application back to yesterday’s version would restore the shortcuts. It would also get rid of dark mode.

**I said “put it back,” but the version I want has never existed in Git.**

The AI can start by looking through the change history, then choose an approach based on what it finds.

| What the AI finds in the history | What it can do |
| --- | --- |
| All the shortcut changes are in a single, independent commit | Use `git revert` to undo that commit and keep dark mode. |
| The shortcuts and dark mode were changed together several times, so reverting would affect both | Refer to yesterday’s settings and restore the old shortcuts in the current version. |

Both approaches have to prove the same thing: yesterday’s shortcuts work, and so does today’s dark mode.

That’s what I mean by letting AI make the choice. I spell out which behaviors to restore and which work to keep. Within the scope I’ve authorized, the AI can assess which approach has the least impact and is easiest to verify. It might consult the Git history several times, only to decide that fixing forward makes more sense and that there’s no need to roll back at all.

## 4. Git will gradually become part of how AI works

I used to hit Ctrl+S all the time while coding. Once I turned on autosave, my editor probably saved more often than I ever did. I just stopped thinking much about saving.

I think something similar could happen with Git. The difference is that autosave decides when to save, while AI can also decide when it’s worth looking back, how far to go, and which version to build on next.

```mermaid
flowchart TD
    A["Developer describes the behavior to preserve"] --> B["AI reviews the history and creates a checkpoint"]
    B --> C["Reverse an existing change or try a new implementation"]
    C --> D{"Does it pass verification?"}
    D -->|No| B
    D -->|Yes| E["Developer reviews the outcome"]
```

To carry out my request to “put it back the way it was yesterday,” the AI might read a dozen commits, open two branches, and throw away all the changes on one of them. I never had to give it a single commit ID.

That’s probably what I find most interesting:

> Git usage could reach an all-time high just as the frequency with which developers run Git commands themselves reaches an all-time low.

## 5. People will exercise control at a higher level

When I hand version control over to AI, there are still three things my team and I have to make explicit, even in a request as simple as “put it back the way it was yesterday.”

**Intent: Why are we making the change?**

There are many ways to write the same piece of code. People first need to explain what problem they’re trying to solve and which principles should hold even if the approach changes. If two goals conflict, which one takes priority? That trade-off shapes every attempt the AI makes next.

**Outcome: How do we know we got it right?**

We can turn expected behavior into acceptance criteria and protect what must not regress with regression tests. Then, even if the AI chooses an approach I never considered, I still have a basis for deciding whether the result is acceptable. Of course, a passing test suite only tells me that the behavior it actually covers meets expectations.

**Trust boundary: Which decisions can we delegate to AI?**

I’m comfortable letting AI try things, compare alternatives, abandon dead ends, and start over. The team should agree in advance on which changes can be delivered directly and which risks call for human review. If the AI finds two acceptance criteria it can’t satisfy at the same time, it should bring the trade-off back to us.

That’s also why I think version history is still worth keeping. The code shows me how we did something at the time. The decisions and tests we recorded alongside it help me judge whether doing it differently today still makes sense.

**Even if I never intend to go back to that version, I still want to know what we promised our users at the time.**

## If we were to reinvent version control today

I used to open the Git history, find a commit, and see what it changed. In the future, I might start with a decision instead.

“Why did we decide that the export should match what’s shown on screen? Which tests protect that behavior? Which features later came to depend on it?”

Making commits more frequently won’t necessarily answer those questions. If a version control tool could let AI start from a decision and find the relevant implementation, tests, and subsequent changes, that history would already have served a purpose even if the AI never rolled back a line of code.

As for whether Git would still be what we use underneath, I’m happy to leave that question open for now.

**If we reinvented version control today and AI were its primary user, would you still design Git?**

## Postscript

If AI gradually internalizes Git, you might wonder whether future developers still need to learn it.

I think knowing Git remains a foundational skill for professional software developers, now and in the future.

What changes as AI-assisted development becomes commonplace is where that skill delivers the most value. It’s less about how fluently you operate the tool and more about how well you understand the history of changes, manage development decisions, and verify the results.

When AI can produce a large amount of code and many versions in a short time, it becomes even more important to understand how those versions relate to one another, what impact the changes have, and whether the recovery strategy AI chose actually makes sense.

We can hand the Git operations over to AI. We still need to know how to read the history, manage the decisions, and verify the work.

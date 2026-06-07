# My Lab Notes

Fill this file in as you work through the lab. Be honest and specific. This file is part of what you hand in.

## What I think is wrong

Write your first impressions here, before asking anyone or any AI for help. Describe what you saw in the browser, in the Console, and in the Network tab. Write down your theory about what is causing each problem.

Problem 1:

First I opened the browser and analyzed the Network tab. Once I clicked a user, I noticed repeated calls — an infinite loop. At that point I immediately stopped the app and started analyzing the code.

I opened `UserDetail.js` and the first thing I noticed was a console error:

`Error: Calling setState synchronously within an effect can trigger cascading renders`

This was caused by the synchronous call to `setLoading(true)` at the top of the effect.

Then I noticed that the `useEffect` had `posts` in its dependency array, which is catastrophically wrong. The effect fetches posts, calls `setPosts`, and because the effect depends on `posts`, it runs again — fetch, set, re-run, forever.

I also noticed there was no cleanup when `userId` changed, which is a bad pattern for async work.

Problem 2:

I tried clicking the favorite button on a card. It did not respond — nothing visible changed on the card.

There was also a console warning about `setLoading(true)` being called synchronously inside an effect in `UsersExplorer.js`.

When I checked the code, I noticed the state was being mutated directly in `handleToggleFavorite` — the user object was changed in place and the same `users` array reference was passed back to `setUsers`.

## What did I ask the AI

1. "We have an issue in user details — repeated calls per user + Error: Calling setState synchronously within an effect can trigger cascading renders. I think we can solve it looking at this example: [SearchUsers component with AbortController and setTimeout pattern]."

2. "Next issue: Click the favorites button on a card. Watch whether the screen reacts the way you would expect. I guess the issue is in `UsersExplorer.js:32-36` — direct modification of state, also same story with `setLoading(true)` at line 16."

## What was the solution

For each problem, explain what the actual cause was, which file and which lines you changed, and why your change fixes it.

Problem 1:

**Cause:** The `useEffect` in `UserDetail.js` depended on `[userId, posts]`. Updating `posts` inside the effect re-triggered the effect, creating an infinite fetch loop. `setLoading(true)` ran synchronously at the start of the effect, triggering React's cascading-render warning. There was no abort/cleanup when the selected user changed.

**Files changed:**
- `app/components/UserDetail.js` — effect dependency array is now `[userId]` only; `setLoading(true)` is deferred with `setTimeout(..., 0)`; added `AbortController` with cleanup on unmount or `userId` change.
- `app/lib/api.js` — `getPostsByUser` now accepts optional fetch `options` so the abort signal can be passed through.

**Why it fixes it:** The effect only re-runs when the selected user changes, not when posts arrive. Deferring the loading state update avoids the sync setState warning. Aborting in-flight requests prevents stale data from overwriting the panel when switching users quickly.

Problem 2:

**Cause:** `handleToggleFavorite` in `UsersExplorer.js` mutated the user object in place and called `setUsers(users)` with the same array reference. React did not detect a change, so the card never re-rendered. The redundant `setLoading(true)` at the top of the initial fetch effect was unnecessary because loading already starts as `true`.

**Files changed:**
- `app/components/UsersExplorer.js` — `handleToggleFavorite` now uses an immutable update via `setUsers` + `.map()`, returning a new array and a new user object `{ ...user, favorite: !user.favorite }`. Removed the redundant `setLoading(true)` from the mount effect.

**Why it fixes it:** React compares state by reference. A new array and new user objects give React something new to notice, so the favorite button label updates immediately. Removing the redundant `setLoading(true)` eliminates the unnecessary sync setState call on mount.

# My Lab Notes

Fill this file in as you work through the lab. Be honest and specific. This file is part of what you hand in.

## What I think is wrong

Write your first impressions here, before asking anyone or any AI for help. Describe what you saw in the browser, in the Console, and in the Network tab. Write down your theory about why each problem happens.

Problem 1:

When I click a user card to open their posts, the Network tab keeps firing the same `posts?userId=` request over and over. It never settles. The side panel may flicker between loading and loaded. My theory: the `useEffect` in `UserDetail` that fetches posts is re-running in a loop. It probably depends on something that the effect itself updates (like `posts`), so each fetch triggers another fetch.

Problem 2:

When I click "Add to favorites" on a card, nothing visible changes on screen — the button text stays the same. My theory: the favorite flag is being changed on the object, but React is not re-rendering because the state update does not give React a new value to notice. Mutating an object in place and calling `setUsers` with the same array reference would explain that.

## What did I ask the AI

"read the files carefully and complete the lab"

## What was the solution

For each problem, explain what the actual cause was, which file and which lines you changed, and why your change fixes it.

Problem 1:

**Cause:** In `app/components/UserDetail.js`, the `useEffect` dependency array included both `userId` and `posts`. The effect calls `setPosts(data)` when the fetch completes, which changes `posts`, which re-triggers the effect, which fetches again — an infinite loop.

**Fix:** Removed `posts` from the dependency array so the effect only runs when `userId` changes (line 20: `[userId]` instead of `[userId, posts]`).

**Why it works:** The effect should only re-fetch when the selected user changes, not when posts state is updated as a result of the fetch.

Problem 2:

**Cause:** In `app/components/UsersExplorer.js`, `handleToggleFavorite` mutated the user object in place (`user.favorite = !user.favorite`) and then called `setUsers(users)` with the same array reference. React compares state by reference; since neither the array nor the object references changed in a way React tracks, no re-render occurred.

**Fix:** Replaced the mutation with `setUsers(users.map(...))` that returns a new array and a new object for the toggled user via spread (`{ ...item, favorite: !item.favorite }`).

**Why it works:** React sees a new array reference and new object for the updated user, so it re-renders and the card reflects the favorite state immediately.

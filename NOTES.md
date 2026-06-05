# My Lab Notes

Fill this file in as you work through the lab. Be honest and specific. This file is part of what you hand in.

## What I think is wrong

Write your first impressions here, before asking anyone or any AI for help. Describe what you saw in the browser, in the Console, and in the Network tab. Write down your theory about what is causing each problem.

Problem 1:
When opening a user, the app kept refetching posts repeatedly. In the Network tab I saw the same `posts?userId=` request fire continuously until I closed the side panel.

Theory: an effect depends on the `posts` state, so after fetching and setting `posts` the effect runs again, creating an infinite loop.

Problem 2:
Clicking the favorite button did not update the UI reliably. The API data changed in memory but the card text/button did not update until a re-render from another action.

Theory: the code mutated the `users` array/object in place and then called `setUsers(users)` with the same reference, so React did not detect a state change.

## What did I ask the AI

I asked for help identifying where React effects or state updates might be incorrect and how to fix them so the app stops refetching and the favorites update immediately.

## What was the solution

For each problem, explain what the actual cause was, which file and which lines you changed, and why your change fixes it.

Problem 1:
Cause: `UserDetail` effect depended on `posts` as well as `userId`, causing the fetch effect to run again whenever `posts` changed. Fixed by removing `posts` from the dependency array so the effect only runs when `userId` changes.

Files changed: [app/components/UserDetail.js](app/components/UserDetail.js)

What I changed: updated the effect dependency from `[userId, posts]` to `[userId]`.

Why it fixes it: the effect no longer re-runs after it sets `posts`, so the fetch settles after a single successful request for the selected user.

Problem 2:
Cause: `UsersExplorer` mutated the existing `users` array/object in place and passed the same reference back to `setUsers`, so React often did not re-render the list.

Files changed: [app/components/UsersExplorer.js](app/components/UsersExplorer.js)

What I changed: replaced the in-place mutation with an immutable update: `setUsers(prev => prev.map(u => u.id === userId ? {...u, favorite: !u.favorite} : u))`.

Why it fixes it: React receives a new array reference and re-renders the list immediately, so the favorite status updates on the card right away.

Final checklist:

- Opening a user no longer triggers endless network requests.
- Toggling favorite updates the card immediately.
- Clicking different users loads their posts correctly.
- No console warnings introduced by these changes.

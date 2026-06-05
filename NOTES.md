# My Lab Notes

Fill this file in as you work through the lab. Be honest and specific. This file is part of what you hand in.

## What I think is wrong

Write your first impressions here, before asking anyone or any AI for help. Describe what you saw in the browser, in the Console, and in the Network tab. Write down your theory about what is causing each problem.

Problem 1:
The user posts panel kept reloading the same request on every render after selecting a user. In the Network tab I saw repeated fetches for the same user posts, and the browser never settled on a single request.

Problem 2:
Clicking the favorite button did not update the card text immediately. The card still showed the old favorite state until something else caused a rerender.

## What did I ask the AI

I used an AI assistant to help inspect the React component logic and verify the bug causes.

## What was the solution

For each problem, explain what the actual cause was, which file and which lines you changed, and why your change fixes it.

Problem 1:
In `app/components/UserDetail.js` the effect depended on `posts` as well as `userId`. Every time posts were fetched and state updated, React re-ran the effect, causing another fetch. I changed the dependency array to only `[userId]` so the posts fetch runs once when the selected user changes.

Problem 2:
In `app/components/UsersExplorer.js` the favorite toggle mutated the existing `users` array and then called `setUsers(users)`. React could not see the update because the array reference did not change. I changed the handler to produce a new array with `map()` and a copied user object, so state updates immediately and the UI reflects the favorite status.

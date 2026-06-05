# My Lab Notes

Fill this file in as you work through the lab. Be honest and specific. This file is part of what you hand in.

## What I think is wrong

Write your first impressions here, before asking anyone or any AI for help. Describe what you saw in the browser, in the Console, and in the Network tab. Write down your theory about what is causing each problem.

Problem 1:
I saw that when I clicked a user card, the app kept fetching posts repeatedly. In the Network tab a new request repeated after each render, even though the selected user did not change.

Problem 2:
When I clicked the favorite button the visible label did not update immediately. The data was being altered, but the component did not rerender because the users array was mutated in place.

## What did I ask the AI

I inspected the code and identified two likely issues: a useEffect dependency problem in `app/components/UserDetail.js` and an in-place state mutation in `app/components/UsersExplorer.js`.

## What was the solution

For each problem, explain what the actual cause was, which file and which lines you changed, and why your change fixes it.

Problem 1:
Cause: `app/components/UserDetail.js` had `posts` included in the effect dependency array, so fetching posts updated state and retriggered the effect forever.
Fix: changed the dependency array to `[userId]` so posts are fetched only when the selected user changes.

Problem 2:
Cause: `app/components/UsersExplorer.js` mutated the existing `users` array and then called `setUsers(users)`, which gave React the same reference and did not trigger a rerender.
Fix: updated `handleToggleFavorite` to use `setUsers` with a new array and object copies, ensuring React sees the changed state and updates the UI.

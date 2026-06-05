# My Lab Notes

Fill this file in as you work through the lab. Be honest and specific. This file is part of what you hand in.

## What I think is wrong

Write your first impressions here, before asking anyone or any AI for help. Describe what you saw in the browser, in the Console, and in the Network tab. Write down your theory about what is causing each problem.

Problem 1: Opening a user should fetch that user's posts once, but the Network tab would keep showing the same posts request. My theory was that the posts component had an effect that re-ran after it updated its own state.

Problem 2: Clicking the favorite button should immediately change the button/card, but the screen did not reliably update. My theory was that the code was changing the existing user object or users array in place, so React did not see a new state value.

## What did I ask the AI

If you used an AI assistant, paste the exact questions or prompts you gave it here. If you did not use one, write that instead.

Prompt used: "do the tasks written in readme and make sure it covers everything"

## What was the solution

For each problem, explain what the actual cause was, which file and which lines you changed, and why your change fixes it.

Problem 1: In `app/components/UserDetail.js`, the effect depended on both `userId` and `posts`, while the effect also updated the posts state. Every successful request created a new posts array, which changed `posts`, which ran the effect again. I changed the dependency list to only `userId`, store the resolved posts with the user they belong to, derive loading from that resolved user id, and added cleanup so old requests cannot update the panel after switching users. Now posts are fetched when the selected user changes and the requests settle.

Problem 2: In `app/components/UsersExplorer.js`, `handleToggleFavorite` found a user, mutated `user.favorite`, and called `setUsers(users)` with the same array reference. React needs a new state value to re-render. I changed it to `setUsers(currentUsers => currentUsers.map(...))`, returning a new array and a new object for the toggled user. The favorite button updates immediately.

Extra coverage: I also added the README's early-finish items: a posts loading skeleton, a favorite count, a name search input, and favorite users sorted to the top.

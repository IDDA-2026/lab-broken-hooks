# My Lab Notes

Fill this file in as you work through the lab. Be honest and specific. This file is part of what you hand in.

## What I think is wrong

Write your first impressions here, before asking anyone or any AI for help. Describe what you saw in the browser, in the Console, and in the Network tab. Write down your theory about what is causing each problem.

Problem 1: When I click a user to see their posts, the network tab goes crazy and just keeps making the same request over and over. I think it's stuck in some kind of loop where fetching the data makes it want to fetch it again.

Problem 2: When I click the "Add to favorites" button, nothing happens on the screen. The button doesn't change. I think the data might be updating in the background, but React doesn't know it needs to refresh the screen to show it.

## What did I ask the AI

"We're going to go to the same strategy as we did at the AiMaded lab we did before. After that, we start implementing part by part and move from there."

Strategy explanation: We started with an overview and analyzed the project, then started to implement step by step.

## What was the solution

For each problem, explain what the actual cause was, which file and which lines you changed, and why your change fixes it.

Problem 1: The infinite network loop was caused by a `useEffect` hook in `app/components/UserDetail.js`. The hook was responsible for fetching the user's posts, but it had `posts` listed in its dependency array. Since `setPosts(data)` updates the `posts` state inside the effect, it triggered the effect to run again endlessly. I fixed it by removing `posts` from the dependency array, making it `[userId]`. This ensures the effect only runs when a new user is selected.

Problem 2: The UI wasn't updating because the `handleToggleFavorite` function in `app/components/UsersExplorer.js` was mutating the existing state directly (`user.favorite = !user.favorite`) and calling `setUsers(users)` with the same array reference. React didn't detect any change because the array reference was the same. I fixed this by using `users.map()` to create a brand new array and returning a new object (`{ ...user, favorite: !user.favorite }`) for the modified user, triggering a re-render.

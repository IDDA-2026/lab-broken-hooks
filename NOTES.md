# My Lab Notes

Fill this file in as you work through the lab. Be honest and specific. This file is part of what you hand in.

## What I think is wrong

Write your first impressions here, before asking anyone or any AI for help. Describe what you saw in the browser, in the Console, and in the Network tab. Write down your theory about what is causing each problem.

Problem 1:
Opening a user likely causes the posts request to repeat because UserDetail has an effect that fetches posts, sets posts, and also lists posts in the dependency array. My theory is that every fetch stores a new posts array, React re-renders, the effect sees posts changed, and it fetches again.

Problem 2:
The favorite button likely changes the data in place but does not give React a new array to render. UsersExplorer finds the user object, flips user.favorite directly, and then calls setUsers(users) with the same array reference. My theory is React does not see a state change, so the card does not update immediately.

## What did I ask the AI

If you used an AI assistant, paste the exact questions or prompts you gave it here. If you did not use one, write that instead.

I asked Codex to inspect the app, reproduce the broken behavior, find the two hook/state issues, fix them with small targeted changes, verify the app, and fill in NOTES.md as part of the deliverable.

## What was the solution

For each problem, explain what the actual cause was, which file and which lines you changed, and why your change fixes it.

Problem 1:
The posts effect in app/components/UserDetail.js depended on both userId and posts. Inside that effect, the fetch callback called setPosts with a new array. Because posts changed, React ran the effect again, which fetched again, which changed posts again. I changed the effect so it depends only on userId. I also store which user the loaded posts belong to and derive loading from postsState.userId !== userId, so switching users shows the loading message until that user's posts arrive. The cleanup flag ignores an older request if I click to another user before the first request finishes. The main changes are in app/components/UserDetail.js lines 8-28 and 34-35.

Problem 2:
The favorite toggle in app/components/UsersExplorer.js mutated the existing user object and passed the same users array back into setUsers. React had no new array reference to notice, so the card did not update immediately. I changed handleToggleFavorite to use a functional setUsers call and map over the current users, returning a new object only for the clicked user. The main change is in app/components/UsersExplorer.js lines 31-36.

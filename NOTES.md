# My Lab Notes

Fill this file in as you work through the lab. Be honest and specific. This file is part of what you hand in.

## What I think is wrong

Write your first impressions here, before asking anyone or any AI for help. Describe what you saw in the browser, in the Console, and in the Network tab. Write down your theory about what is causing each problem.

Problem 1: The application performs an infinite loop of API requests to fetch posts (`/posts?userId=X`) when a user is selected. This happens because `UserDetail.js` uses a `useEffect` hook that lists `posts` in its dependency array. Inside this effect, `setPosts` is called. Setting the posts updates the state, which triggers the effect to run again, causing the infinite loop.

Problem 2: Clicking the favorite button on a user card does not update the card's visual state on screen. This occurs because in `UsersExplorer.js`, `handleToggleFavorite` mutates the existing `users` array and objects in place rather than creating a new array/object reference. Since React uses reference equality for state updates, it does not notice that the state has changed and does not re-render the components.

## What did I ask the AI

I did not use an AI assistant to diagnose the issue. The bugs were found directly by inspecting the dependency arrays and state mutation behaviors in the source files.

## What was the solution

For each problem, explain what the actual cause was, which file and which lines you changed, and why your change fixes it.

Problem 1: 
- **Actual Cause**: The `useEffect` hook in `app/components/UserDetail.js` listed `posts` in its dependency array. Inside the effect callback, `setPosts(data)` was invoked. Modifying the state of `posts` caused the hook to trigger again, initiating a network request and invoking `setPosts` continuously, resulting in an infinite API loop.
- **File & Lines changed**: [UserDetail.js](file:///Users/yusifxankisiyev/Desktop/lab-broken-hooks/app/components/UserDetail.js#L11-L21)
- **Why the change fixes it**: Removing `posts` from the dependency array means the effect is only run when the `userId` prop changes. Since we only write to `posts` and do not read it within the effect, removing it safely stops the infinite loop.

Problem 2:
- **Actual Cause**: The state updates in `handleToggleFavorite` in `app/components/UsersExplorer.js` directly mutated the `users` array in place (via `const user = users.find(...)` and `user.favorite = !user.favorite`). React uses reference equality (Object.is) to determine if state has changed. Because the reference to the `users` array did not change, React did not trigger a re-render.
- **File & Lines changed**: [UsersExplorer.js](file:///Users/yusifxankisiyev/Desktop/lab-broken-hooks/app/components/UsersExplorer.js#L30-L38)
- **Why the change fixes it**: Toggling the favorite attribute using `prevUsers.map(...)` produces a shallow copy of the array and updates only the target user's object immutably. This creates a new array reference, which React correctly identifies as a state change, triggering a re-render.

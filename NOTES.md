# My Lab Notes

Fill this file in as you work through the lab. Be honest and specific. This file is part of what you hand in.

## What I think is wrong

Problem 1:
Opening a user causes the posts request to repeat continuously. The Network tab shows the same /posts?userId= request firing again and again after selecting a user.

Problem 2:
Marking a user favorite does not update the card text reliably. The button click seems to toggle the underlying object, but the UI does not refresh because React is given the same array instance.

## What did I ask the AI

I used the assistant to confirm the cause of the repeated effect and the state update issue.

## What was the solution

Problem 1:
The bug was in `app/components/UserDetail.js`. The `useEffect` depended on `posts`, so every time `setPosts` updated state, React reran the effect and fetched again. I changed the dependency array to `[userId]` so posts are fetched only when the selected user changes.

Problem 2:
The bug was in `app/components/UsersExplorer.js`. `handleToggleFavorite` mutated the existing `users` array and then called `setUsers(users)`, so React saw the same array object and did not re-render. I changed it to create a new users array with `map` and `setUsers((currentUsers) => ...)` so React receives a new value and updates the UI immediately.

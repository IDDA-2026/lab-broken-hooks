# My Lab Notes

## What I think is wrong

### Problem 1 — Infinite fetch loop when a user is selected

**What I saw:** Opening the Network tab and clicking a user card causes the posts endpoint (`/posts?userId=X`) to fire continuously, over and over, never stopping.

**Theory before looking at code:** The `useEffect` in `UserDetail` probably has a dependency that itself gets updated inside the effect, creating a cycle: effect runs → state changes → dependency changes → effect runs again.

**After reading the code:** Confirmed. In `UserDetail.js` line 20, the dependency array is `[userId, posts]`. Inside the effect, `setPosts(data)` is called, which updates `posts`. That updated `posts` value is a dependency, so React re-runs the effect, which fetches again, which calls `setPosts` again — infinite loop.

### Problem 2 — Clicking "Add to favorites" does nothing on screen

**What I saw:** Clicking the favorites button produces no visual change. The button label stays "Add to favorites" and the card doesn't update.

**Theory before looking at code:** The state update probably isn't giving React a new value to compare against. Either the same reference is being passed to `setState`, or the component never re-renders because React can't detect a change.

**After reading the code:** Confirmed. In `UsersExplorer.js` lines 33–35, `handleToggleFavorite` mutates the user object directly (`user.favorite = !user.favorite`) and then calls `setUsers(users)` with the exact same array reference. React does a shallow reference check: the array reference hasn't changed, so it skips the re-render entirely. The data changed in memory but React never knew about it.

## What did I ask the AI

I used Claude Code (Claude Sonnet 4.6) to read the source files and confirm my analysis. I did not ask it for the solution — I identified both bugs from reading the code. I then asked it to apply the fixes I had already reasoned through.

## What was the solution

### Problem 1 — `UserDetail.js` line 20

**Root cause:** `posts` was listed as a dependency of the `useEffect` that also calls `setPosts`. This creates a self-referential loop.

**Fix:** Remove `posts` from the dependency array. The effect should only re-run when `userId` changes (a different user was selected), not every time the fetched posts land.

```js
// Before
}, [userId, posts]);

// After
}, [userId]);
```

**Why this fixes it:** The effect now only fires when `userId` changes. Once posts are fetched and `setPosts` is called, `posts` is no longer a trigger — React has no reason to re-run the effect until a different user is selected.

### Problem 2 — `UsersExplorer.js` lines 32–36

**Root cause:** In-place mutation of an object inside the `users` array, followed by passing the same array reference to `setUsers`. React's state update check is referential: if the reference is identical, no re-render is scheduled.

**Fix:** Use `Array.map` to produce a new array, and spread the user object to produce a new object with the toggled `favorite` field.

```js
// Before
function handleToggleFavorite(userId) {
  const user = users.find((item) => item.id === userId);
  user.favorite = !user.favorite;
  setUsers(users);
}

// After
function handleToggleFavorite(userId) {
  setUsers(users.map((user) =>
    user.id === userId ? { ...user, favorite: !user.favorite } : user
  ));
}
```

**Why this fixes it:** `map` returns a brand-new array, and `{ ...user, favorite: !user.favorite }` returns a brand-new object for the toggled user. React sees a new reference, schedules a re-render, and the card immediately shows the updated button label.

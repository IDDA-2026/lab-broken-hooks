# My Lab Notes

Fill this file in as you work through the lab. Be honest and specific. This file is part of what you hand in.

## What I think is wrong

When interacting with cards it starts glitching like broken old tv's.Posts part is not staying on screen.
When I click add to favorites button, it does the job with a delay of 3-5 seconds. During that, in the network tab I can see that status code is turning 304 for the same id ,and it is almost infinite number of it.
It is sending soo much requests , for 2 minutes I had 900+ requests in the devtools-network.

Problem 1:

Problem 2:

## What did I ask the AI

I used ChatGPT. I said:
A React lab where there are two problems (not related with each other). One is about a component running work too often or at the wrong moment. The other one is when I open a user, the app glitches and sends hundreds of repeated requests for the same id. When I click add to favorites, it updates with a delay. Tell me why that might happen and where / how can I fix it. Also how it should look like at devtools after I fix it.

## What was the solution

### Problem 1: too many requests / glitching

Likely cause: a `useEffect` is missing a dependency array or has the wrong dependency.

Bad example:

```js
useEffect(() => {
  getPosts(userId);
});
```

This runs after **every render**, so if `getPosts()` updates state, React renders again, then fetches again, forever.

Fix:

```js
useEffect(() => {
  getPosts(userId);
}, [userId]);
```

Check the component that loads posts when you open a user. It may be called something like:

```js
UserDetails.jsx
UserPosts.jsx
Posts.jsx
```

After fixing: DevTools Network should show only **one posts request per opened user**, not hundreds of repeated `304` requests.

### Problem 2: favorite updates slowly

Likely cause: state is being mutated directly.

Bad example:

```js
user.favorite = true;
setUsers(users);
```

React may not update immediately because the same array/object is reused.

Fix:

```js
setUsers(users.map(user =>
  user.id === id
    ? { ...user, favorite: !user.favorite }
    : user
));
```

Check the file with the favorite button, maybe:

```js
UserCard.jsx
UsersList.jsx
FavoriteButton.jsx
```

After fixing: when you click Add to favorites, the UI should update **immediately**, and DevTools should not show a huge loop of repeated requests.


## HOW I FIXED

1.In UserDetail.js file ,UseEffect ependency array was using :[userId, posts]. Every time it was updating the posts state,so that took us to having so many requests. I deleted posts and it was fixed.

 useEffect(() => {
    if (userId == null) {
      return;
    }
    setLoading(true);
    getPostsByUser(userId).then((data) => {
      setPosts(data);
      setLoading(false);
    });
  }, [userId]);


2.I changed UsersExplorer.js file , function hadnleToggleFavorite had problems. It was not creating a new state,it was updateing the same one.Thats why it didn't show us the change in the site at the right time.

  // function handleToggleFavorite(userId) {
  //   const user = users.find((item) => item.id === userId);
  //   user.favorite = !user.favorite;
  //   setUsers(users);
  // }
  function handleToggleFavorite(userId) {
  setUsers(
    users.map((user) =>
      user.id === userId
        ? { ...user, favorite: !user.favorite }
        : user
    )
  );
}
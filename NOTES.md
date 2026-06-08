# My Lab Notes

## What I think is wrong

Write your first impressions here, before asking anyone or any AI for help. Describe what you saw in the browser, in the Console, and in the Network tab. Write down your theory about what is causing each problem.

Problem 1: (Endless Fetch Loop)
The moment I opened the app and clicked on a user card to view their details, the entire page began to stutter, and my browser tab almost froze. When I opened the browser DevTools and checked the Network tab, I saw an endless waterfall of identical HTTP GET requests firing every millisecond to fetch the user's posts. The data structure and the styling components looked completely fine on the surface—the sidebar opened in the right place, and the layout didn’t break—so I knew the issue wasn't a CSS bug or a wrong API endpoint URL.

Problem 2: (Favorites Button doesn't work)
When I clicked the star/favorite button on any user card, the console didn't throw any errors, but absolutely nothing changed on the UI. The card remained exactly the same as if the click event handler wasn't doing anything at all. However, looking at the structural code, the event listener was properly bound, and the logic to switch the boolean value seemed correct. The styles also loaded perfectly fine. 

## What did I ask the AI

If you used an AI assistant, paste the exact questions or prompts you gave it here. If you did not use one, write that instead.

1. First, I shared the whole lab description and `page.js` to set the context and let the AI know we are troubleshooting.
2. Then, I asked: *"Which files do I need to look into to get out of this endless loop?"*
3. After that, I asked: *"How can I make the favorite buttons actually work?"*
4. Later, I asked the AI how and where to implement the bonus features inside the components.

## What was the solution

For each problem, explain what the actual cause was, which file and which lines you changed, and why your change fixes it.

Problem 1:
- **Actual Cause:** Inside `app/components/UserDetail.js`, the `useEffect` hook that fetches data had `posts` added to its dependency array. Because `setPosts` was being called inside that very same effect, it created a circular reaction: fetching posts updated the state -> updating the state triggered the effect -> the effect fetched posts again.
- **File and Lines Changed:** `app/components/UserDetail.js` (The dependency array at the end of the `useEffect` block).
- **Why it fixes it:** I removed `posts` from the dependency array, leaving only `[userId]`. Now, the component safely fetches data only once when a new user is targeted.

Problem 2:
- **Actual Cause:** Inside `app/components/UsersExplorer.js`, the previous code was mutating the state directly (`user.favorite = !user.favorite`) and then setting the state with the same array pointer (`setUsers(users)`). Since the memory reference of the array never changed, React thought nothing happened and skipped the re-render.
- **File and Lines Changed:** `app/components/UsersExplorer.js` (Inside the `handleToggleFavorite` function).
- **Why it fixes it:** I refactored the function using an immutable pattern with `.map()`. By returning a fresh copy of the array and spreading the targeted user object (`{ ...user, favorite: !user.favorite }`), React detects the brand-new reference and immediately updates the card UI.
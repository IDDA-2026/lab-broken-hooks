# My Lab Notes

Fill this file in as you work through the lab. Be honest and specific. This file is part of what you hand in.

## What I think is wrong

Write your first impressions here, before asking anyone or any AI for help. Describe what you saw in the browser, in the Console, and in the Network tab. Write down your theory about what is causing each problem.

Problem 1:
For the first time when I opened the web page it was okay. Then, when I clicked on a user, it didn't show the posts properly. Instead, it was rendering the component multiple times in a second. I checked the network tab in DevTools and saw that it was sending requests endlessly, so that was the main problem.

Problem 2:
The second problem was with the favorite button. When I clicked it for a user, it didn't change the state of the user visually on the screen. The click happened, but the UI stayed frozen and didn't update.

## What did I ask the AI

I asked for the solutions to both problems. Specifically, I wanted to find out what was missing, what was extra, and which parts of the files I should modify without breaking the existing code structure. 

## What was the solution

For each problem, explain what the actual cause was, which file and which lines you changed, and why your change fixes it.

Problem 1:
In the first problem, we changed the useEffect hook inside the UserDetails component. The root cause was that the hook was tracking both userId and posts in its dependency array. Every time userId changed, the API fetched data and updated the posts state. But since posts was also a dependency, updating it triggered the fetch again, causing a massive infinite loop. I deleted posts from the dependency array so the effect now strictly runs and re-fetches only when the userId actually changes.

Problem 2:
In the second part, we modified the handleToggleFavorite method inside usersExplorer. The original method was mutating the user object directly (user.favorite = !user.favorite) and passing the same array back to setUsers(users). Because it was referring to the exact same array address (reference) in memory, React thought the data hadn't changed and skipped the UI re-render. To fix this, I used the .map() method to create a brand-new array reference and used the spread operator ({ ...item, favorite: !item.favorite }) to update the favorite state safely. Now React detects the new reference and instantly updates the screen.
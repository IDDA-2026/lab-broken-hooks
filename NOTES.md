# My Lab Notes

Fill this file in as you work through the lab. Be honest and specific. This file is part of what you hand in.

-- First, i inspected the app as it is. I realized that it is trying to show something on the side but "Loading posts..." text keeps interrupting it. I checked each file, starting from page.js, then UserExplorer, then UserCard, and then UserDetail. And i thought this problem must be about a loop, because it keeps showing and hiding posts on the side. But i found nothing about the map() methods. Then i saw it, the UseEffect method inside UserDetail.js...

## What I think is wrong

Write your first impressions here, before asking anyone or any AI for help. Describe what you saw in the browser, in the Console, and in the Network tab. Write down your theory about what is causing each problem.

Problem 1: The Posts for Selected User is not showing properly, it keeps twitching and blinking. The problem was in UserDetail.js. Initially, when we didnt click anywhere the selectedUserId was null, so the app was just chilling. But when we clicked a user, the useEffect hook tries to update the posts state variable. And it is set to update automatically when posts variable changes. So thats why it keeps updating, and re-rendering continuosly.

Problem 2: Add to Favorites button should work when clicked. Instead, it works after we click another User. Initially i saw that the favorite state changes, but does not render when changed. 

## What did I ask the AI

If you used an AI assistant, paste the exact questions or prompts you gave it here. If you did not use one, write that instead.

-- 1 For the first problem, i didnt use AI! Yes i found the problem myself (it took ~30mins but its worth the proud feeling) :DDD

-- 2 I asked ChatGPT for non-updating favorite state. And it said that the render should happen when a state variable changes and recommended to check the state change. Then it clicked. I checked the handleToggleFavorute function, and as ChatGPT said, it was mutating the current state variable, not updating properly.

## What was the solution

For each problem, explain what the actual cause was, which file and which lines you changed, and why your change fixes it.

Problem 1: I changed the useEffect dependencies so that ir re-renders when userId is changed, not when posts change.

Problem 2: I changed the handleFavorite so that it will update the current state variable instead of mutating it. I did it by re-building the users variable with one changing user favorite property.

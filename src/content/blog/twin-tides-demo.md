---
title: "Twin Tides: the demo is out"
description: A side-view action JRPG about twins, built in Godot, where
  learning to parry matters more than mashing attack.
pubDate: 2026-12-27T16:30:00.000+07:00
heroImage: /uploads/twin-tides/water-arts.png
tags:
  - gamedev
  - godot
draft: false
---
I made a game and you can play it now: [Twin Tides](https://billgun.itch.io/twin-tides), a free demo of a side-view action JRPG. It runs in the browser.

You play twins. Mana fights with a rapier and water magic, his sister Sana fights with gauntlets, and only one of them is on the field at a time. The combat takes after the Tales series, with a parry inspired by Nine Sols.

![Sana punching a mushroom creature in the forest](/uploads/twin-tides/sana.png)

## Cutting things first

The first plan had a second half taken from Mana Khemia, with an academy, crafting and a calendar. I dropped it before building it, because it was too much for a player to juggle. Combat is the focus, and there is at most one light system around it.

The map got the same treatment later, going from 17 rooms down to 11.

## Making the parry matter

My rule for defence is simple. Guarding and dodging are never punished and never rewarded. Only a perfect parry gives you MP and an opening.

The problem was that you didn't need it. You could spam attack, walk to the other side of the enemy and win every fight. So I changed a few things:

- Perfect parries fill a break bar, and a broken enemy takes extra damage.
- Enemies block your way on the ground, so you can't just walk through them.
- An enemy keeps turning to face you until just before its blow.

Later I also made enemies take turns, because several of them attacking at once made it too hard to move around.

![Mana facing a stone golem boss](/uploads/twin-tides/boss.png)

## How it was made

Twin Tides is built in Godot 4.8 with GDScript. I used AI tools for art, sound effects, code and writing. The music is by a human composer, Marllon Silva (xDeviruchi).

![The twins crossing a misty lake by boat](/uploads/twin-tides/opening.png)

## What's next

This is a demo to find out whether the combat idea works. If you play it, tell me how the parry feels: did you use it, or could you get by without it?

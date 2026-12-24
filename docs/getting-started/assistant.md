---
description: "Give the RainBox assistant a model, ask it something, and see how it came to its reply."
---

# Set up the assistant

The assistant does more than a direct chat: it can use its memory, your boards and reminders, and it checks its reply
before sending it. It also takes much longer, often [minutes instead of seconds](../limitations.md#it-is-slow).

It does not get a model directly. It gets a *model group*, a list of models in order of priority, where the next is tried
if the first fails.

## 1. Make a model group

1. Open **Settings › Models › Groups**, and press **+ new group**.
2. Write a name, such as `Everyday`. Set **Structured output** to **Must have**, which the assistant needs. Press
   **Create**.
3. Press **Edit priority list**, and press **Select** beside `gemma4:e4b-mlx`.

One model is enough.

## 2. Give it to the assistant

1. Open **Settings › Models › Agent models**.
2. Find the row **assistant.default**, choose your group, and press **Save**.

The other rows that begin with `assistant.` are the separate calls the assistant makes. They use `assistant.default` until
you give them a group of their own, so leave them.

## 3. Ask it something

1. In the chat, press **+ New chat**, choose **Assistant**, and press **Create**.
2. Write something short, such as "Remember that my favorite tree is the birch."

While it works, the room shows which step it is at.

## 4. See what it did

Click **Worked for …** above the reply, and then **Inspect**. The page shows every step: what the model decided and why,
what it looked up, and how long each call took. When a reply is wrong, this is where you find out whether it looked in the
wrong place, or found the right thing and misread it.

## What it may do

The panel on the right has a switch for each group of tools, such as Memory, Kanban and Reminders. They apply to that room
only. With fewer tools the model has less to choose between.

Some changes are made at once, and most of those can be undone. Others wait until you have confirmed them in the chat.

Next: [Tell it about yourself](about-you.md).

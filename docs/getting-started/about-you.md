---
description: "Fill in your profile in RainBox, and decide what the assistant remembers."
---

# Tell it about yourself

The assistant knows nothing about you on a new installation. There are two places to tell it: your profile, for what is
always relevant, and its memory, for the rest.

What you write is stored on your computer. It becomes part of what is sent to the model, so check
[Where your data goes](../privacy.md) before you use a cloud model.

## Your profile

The profile holds your name, your language, and how you write dates, times and numbers. It is included in everything the
assistant does, so keep it to what matters.

1. Open **Settings › Profile**. Under **Templates**, find the country closest to yours, and choose **Duplicate** in its
   menu. The people in the templates are examples.
2. Fill in your own details in the copy. Every field is optional.
3. Open **Settings › Configuration**, find `profile.current`, press **Edit**, and choose your profile.

Without the last step the profile is stored, but not used.

A profile is not an account. Switching to another one changes who the assistant thinks it is talking to, but the rooms,
the memories and everything else are still there for anyone to see.

## What it remembers

When you ask the assistant to remember something, it is saved as a **candidate**. A candidate does not affect later replies
until you accept it.

1. Follow the link in the reply, or open **Memory** and find it under **Candidate**.
2. Check that the text is what you meant. Use **Correct…** if it is not.
3. Press **Activate**, or **Reject** if it should not be there.

A memory belongs to the room it was made in. To use it in other rooms, change that with **Scope…**.

Remembering a fact does not mean that it is always found, or that it is repeated correctly. When a reply is wrong although
the memory is right, [inspect the reply](assistant.md#4-see-what-it-did).

## After that

There is no set path from here. [Chat](first-chat.md) is a good place to stay for a while. When you want more, look at
Kanban, Cron and the Commander, and at the [screenshots](../screenshots/index.md).

How the parts work inside is described in the
[notes in the code's repository](https://github.com/neoneye/rainbox-code/blob/main/source/notes/README.md). They are
written for those who work on the code.

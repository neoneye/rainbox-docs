---
description: "What RainBox does badly or not at all: hallucinations, speed, tools, skills, users and stability."
---

# Limitations

RainBox is an experiment. This page lists what to expect, so that you do not have to find out by yourself.

## It gets things wrong

The models hallucinate, and they do it a lot. RainBox is tested by its author on questions about their own life, where a
wrong answer is easy to see, and the models often get small details wrong: an answer that looks right, with one thing in
it that is not.

RainBox tries to reduce this. The assistant looks things up in what it has stored, and a second model call checks a reply
before it is sent. That does not remove the problem, because the check is done by a local model too.

Check anything that matters. You will notice mistakes about your own life; you will not notice them as easily in a
subject you do not know.

## It is slow

The assistant makes several model calls for one reply. As an example, on a new installation on a MacBook Pro with an M1
Max and 64 GB of memory, with the model `gemma4:e4b-mlx`:

| What was asked | Model calls | Time |
|---|---|---|
| One short question, directly to the model | 1 | 9 seconds, including loading the model |
| "Remember that my favorite tree is the birch.", to the assistant | 5 | 2 minutes and 7 seconds |

Each was measured once, so take them as an order of magnitude. A longer conversation means more context, which makes it
slower. Long runs also make a laptop hot.

## Tools and MCP are unreliable

Local models are bad at calling tools. They often call a tool several times when it should be called once, or forget to
call it at all. RainBox has an agent that uses tools from MCP servers, and it suffers from exactly this. Do not connect it
to anything where a repeated or missing call does harm.

The assistant does not use the models' tool calling. It asks for one step at a time as structured data, which works
better, but it can still choose the wrong step.

## Skills are not supported

There is some early code for skills in the repository, and the word shows up in a few places in the app. It has not been
looked into properly, so treat it as not being there.

## One user, and no login

There are no accounts, no login and no permissions. Anyone who can open the address can read everything, change
everything, and use the Commander to change files on the disk.

RainBox listens only on `127.0.0.1`, so other computers cannot reach it. Do not change that by putting it behind a proxy
or a tunnel, and do not run it on a computer where you do not trust the other users.

## Desktop only, and no general undo

Two things are left out on purpose, because they would slow down the work on new things:

- **Mobile.** The pages are made for a wide window and a keyboard. They are not adapted to a phone.
- **Undo.** There is no general undo. Some of the changes the assistant makes can be undone, and the Commander moves
  deleted files to the Trash, but expect that what you change or delete elsewhere is gone. Make
  [backups](https://github.com/neoneye/rainbox-code/blob/main/source/notes/backup.md).

## No stability

- There are no releases. You run the newest code.
- Settings, pages and the database can change at any time.
- It is developed and used on a Mac with Apple silicon. It is written to run on Linux too, but that is not where it is
  used. It does not run on Windows.
- There is no support.

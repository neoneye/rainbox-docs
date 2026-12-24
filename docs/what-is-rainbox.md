---
description: "What RainBox is, why it exists, what it consists of, and who it is and is not for."
---

# What RainBox is

RainBox is a personal assistant that runs on your own computer, with language models that run on that computer too. You
use it in the browser, at an address only that computer can open.

## Why it exists

Its author tried a few of the other AI harnesses, and none of them appealed. RainBox is what came out of that: something
that runs on localhost, with the things its author finds useful.

- **Private data must not end up in the cloud.** This is the reason for local models, and it is worth what it costs in
  speed and quality. [Where your data goes](privacy.md) lists the exceptions, all of which you have to turn on.
- **It does not try to beat the other harnesses**, open or closed. If you want the most capable assistant, use one with a
  large cloud model.
- **It is built around one person's needs.** What is in it is there because its author wanted it, not because it
  completes a list of features.

## What is in it

| Part | What it does |
|---|---|
| Chat | Rooms where you talk directly to one model, to the assistant, or to several agents |
| Assistant | Works in steps: looks something up, does something, then replies. Every step can be inspected afterwards |
| Memory | Facts it has been told to remember, which you can review, correct and reject |
| Kanban | Boards of tasks that you and the assistant both keep |
| Cron | Scheduled jobs and reminders |
| Commander | A file manager with two panels, driven from the keyboard |
| Models | Settings per model, groups to fall back on, and benchmarks to compare the models you have |
| Activity | Every model call: how long it took, what was sent, and what came back |

The [screenshots](screenshots/index.md) show some of them.

## How finished the parts are

All of it is experimental, but not equally so.

- **The Commander is probably the most finished part.** Its author made Newton Commander, a file manager for the Mac,
  about 13 years earlier, and knew which features to build.
- **The chat is the least mature**, although it is meant to be one of the main ways to use RainBox.

The Commander is in the browser for a reason: the intention is to control the computer from another one. That has not been
tried, and it does not work today: the Commander refuses a browser that is not on the same computer, and there is
[no login](limitations.md#one-user-and-no-login) to make it safe.

## How it works

RainBox is a Python program with its data in a Postgres database. When there is work for an agent, it starts that agent
as a process of its own, and the process ends when the work is done. The models run in a separate program, normally
[Ollama](https://ollama.com/).

## The hard part: the context

A model only knows what is in the text it is given for each reply, its *context*. Local models are limited in how much of
it they can use. The more context they get, the slower they answer and the worse they reason.

So most of the work in RainBox is about what to put in the context, what to leave out, and in which order. That is not
solved. Do not expect miracles.

## Who it is for

Its author, first of all. Beyond that, it may interest you if you want to see how a personal assistant on local models can
be put together, you are comfortable in a terminal, and you can live with things that break or change.

It is not for you if you need answers you can rely on without checking, or something that is supported and stable.

## One user or several

That is not decided. Today RainBox has one user, and apart from a demo to a friend that is how it has been used. There is
[no login](limitations.md#one-user-and-no-login).

The direction its author leans towards is a system shared by a family of one to five people, on a computer in their home.
It does not exist yet.

---
description: "Screenshots of RainBox, each with a description: the chat, the Commander, the models, the prompts and the benchmarks."
hide:
  - toc
---

# Screenshots

RainBox is a personal assistant that runs on local models, on your own machine, and you use it in the browser. This is
what it looks like. Click a picture to see it large, and use the arrows to go to the next.

## Chat

<div class="screenshot" markdown>

![A chat room where a local model explains what /dev/fd/2 is](2026-12-23-chat.webp){ loading=lazy }

### Talk to a local model

Rooms are kept in folders on the left. In a direct chat like this one you talk to a single model, and the panel on the
right sets which model answers, how much of the history it sees, and its system prompt. This room is a file system
expert: give it a path, and it explains what is there.

</div>

## Commander

The Commander is a file manager with two panels, driven from the keyboard.

<div class="screenshot" markdown>

![The Action wizard, a list of what can be done with the selected directory](2026-12-23-commander-action-wizard.webp){ loading=lazy }

### Every action in one box

Shift + Space opens the Action wizard. It lists what can be done with the selected item: rename, copy, move, compress,
search and more. Choose with the arrows or a digit, or type a few letters of a name. An action that is not possible right
now says why.

</div>

<div class="screenshot" markdown>

![The inspector shows the bytes of a JPEG file, with the menu of modes open](2026-12-23-commander-inspector-hex.webp){ loading=lazy }

### Look inside a file

The inspector shows the selected file beside the list: as an image, text, bytes, formatted markdown or a web page. It can
also follow a file as it grows, or tell its checksums and what it is made of. Here it shows the bytes of a JPEG.

</div>

<div class="screenshot" markdown>

![A treemap of a directory of 1.2 GB, where the largest items are the largest boxes](2026-12-23-commander-inspector-treemap.webp){ loading=lazy }

### See what takes up the space

For a directory, the inspector can draw a treemap: the larger the box, the more space the item takes on the disk, and the
color tells what kind of file it is. Here nearly all of a Rust project's 1.2 GB is build output.

</div>

## Models

<div class="screenshot" markdown>

![The settings of one model configuration, with buttons that test the connection](2026-12-23-settings-model-configs.webp){ loading=lazy }

### Tune each model

RainBox finds the models that are installed locally, here in Ollama. Each can have several sets of overrides, such as the
temperature, the size of the context window, and whether the model thinks first. The buttons test chat, streaming,
structured output and function calling.

</div>

<div class="screenshot" markdown>

![A model group with three models in order of priority](2026-12-23-settings-model-groups.webp){ loading=lazy }

### Group models by priority

An agent is given a group rather than a single model. The group lists models in order of priority, so there is another to
fall back on, and it says what its members must support, such as structured output.

</div>

## Prompts

<div class="screenshot" markdown>

![A stored system prompt for translating between English and Danish](2026-12-23-settings-prompts.webp){ loading=lazy }

### Keep a library of prompts

System prompts are kept in folders and used by the direct chats. A new version is made by cloning a prompt, and it can be
compared with the one it was based on. This one translates between English and Danish.

</div>

## Benchmarks

<div class="screenshot" markdown>

![A table of six small tasks and how each model did on them](2026-12-23-settings-benchmark-basic.webp){ loading=lazy }

### Compare models on small tasks

The basic benchmark gives every configured model the same small tasks, such as reversing a list or calling tools in the
right order, and shows how many answers were right and how long they took.

</div>

<div class="screenshot" markdown>

![A table of how vision models read the words in a test image](2026-12-23-settings-benchmark-vision.webp){ loading=lazy }

### Compare models that see

The vision benchmark shows each model an image with five words and asks which words there are, and which is in the center
and in each corner. The table tells how many answers were right, and what they cost in time and tokens.

</div>

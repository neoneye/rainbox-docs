---
description: "Where the data in RainBox is stored, and each of the ways it can leave the machine."
---

# Where your data goes

The purpose of RainBox is that private data does not end up in the cloud. On a new installation with only local models,
your messages, memories and files stay on your computer. Some optional parts do send data out, and this page lists them.

## What is stored on your computer

Nearly everything RainBox knows is in a Postgres database on your computer: messages, memories, your profile, boards and
settings. The text that was sent to the models, and what they answered, is kept there for 14 days, so that a reply can be
inspected.

RainBox does not encrypt the database. Turn on disk encryption, such as FileVault, if someone else could get hold of the
computer.

## What can send your data out

All of these are off until you set them up.

| What | What leaves the computer |
|---|---|
| **OpenRouter models** | RainBox can use cloud models through [OpenRouter](https://openrouter.ai/). Whatever is put in the context is sent there: your messages, and what was looked up for the reply. It takes an API key, and adding the model by hand. After that there is no warning when it is used |
| **Ollama's cloud models** | Models with `cloud` in their name, such as those ending in `:cloud`, look like local models in RainBox, but Ollama sends the text on to its own servers. Do not use them for anything private |
| **Discord and Telegram bridges** | Connect a room to a channel. What is written in the room is sent to Discord or Telegram, which keep it |
| **Deep research** | A separate command that searches the web. The search words go to the search service, and the pages it reads can see your address |
| **MCP servers** | Programs you add yourself. What they send, and where, depends on them |
| **Backup with git push** | Encrypted before it is written, and pushed to the git repository you choose |

If you want to be sure, leave `OPENROUTER_API_KEY` empty, and do not download cloud models in Ollama.

## What goes out without your data

- **The browser fetches a few scripts from `cdn.jsdelivr.net`** on the pages Chat, Prompt and Persona, for showing Markdown
  and editing text. Your messages are not sent, but jsDelivr can see your address, and you have to trust that the scripts
  it sends are the right ones.
- **Models are downloaded** from Ollama, and the optional voice services download theirs from Hugging Face the first time
  they are used. After that they run on your computer.

RainBox has no telemetry. This web site counts its visitors with Google Analytics, see
[This documentation](about.md#google-analytics); RainBox does not.

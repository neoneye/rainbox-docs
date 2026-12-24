---
description: "Talk directly to a local model in RainBox, the simplest thing it can do."
---

# Your first chat

The simplest thing RainBox does is to pass your messages to a model and show the reply. It is a good first test, because
only one thing can go wrong at a time.

1. Open <http://127.0.0.1:5000/chat>.
2. Press **+ New chat**. Write a name, choose **Direct**, and press **Create**.
3. The panel on the right shows the room's settings. Under **Model**, choose `gemma4:e4b-mlx`, and press **Save**.
4. Write a message, and press Enter.

The first reply takes longer, because the model has to be loaded into memory.

## The three kinds of rooms

| Kind | Who answers |
|---|---|
| **Direct** | One model. It sees the conversation, and nothing else: no memory, no profile, no tools |
| **Assistant** | The assistant, which can look things up and do things. It has to be [set up](assistant.md) first |
| **Group chat** | The agents you choose. Each needs a model group of its own |

The room **general**, which is there from the start, is a group chat with two agents that have no models yet. Leave it for
later.

## Things to try

- **System prompt**, in the panel on the right, tells the model who it is and how to answer.
- **History window** limits how many of the earlier messages the model sees. When a long conversation gets slow, make it
  smaller.
- Ask about something you know well, and look for mistakes. That tells you how far to trust this model.

If there is no reply, the room says why. The most common reason is that the model took more than 60 seconds; raise
**Request timeout** in the same panel.

Next: [Set up the assistant](assistant.md).

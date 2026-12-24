---
description: "Install Postgres, Ollama and RainBox on a Mac, start it, and check that it works."
---

# Install

These steps are for a Mac with Apple silicon and [Homebrew](https://brew.sh/), which is where RainBox is used. Read
[Limitations](../limitations.md) first, if you have not.

You need:

- Python 3.11 or later. The steps were tried with 3.15.
- About 12 GB of disk space, most of it for the models.
- Enough memory for the model. The one suggested here takes about 10 GB while it runs.

## 1. Postgres

RainBox keeps its data in Postgres, with the extension pgvector.

```bash
brew install postgresql@17 pgvector
```

```bash
brew services start postgresql@17
```

Homebrew does not put this version's commands on your path by itself. This does it for the terminal you have open:

```bash
export PATH="$(brew --prefix postgresql@17)/bin:$PATH"
```

Create the database. RainBox makes its tables, and turns on the extension, when it starts.

```bash
createdb rainbox_production
```

## 2. Ollama and two models

Install [Ollama](https://ollama.com/download) and start it. Then download a model to talk to:

```bash
ollama pull gemma4:e4b-mlx
```

And a small one that RainBox uses to search its memory by meaning:

```bash
ollama pull embeddinggemma:300m
```

`gemma4:e4b-mlx` is 9.5 GB and made for Apple silicon. Any other chat model in Ollama can be used instead. Smaller ones
are faster and make more mistakes. Jan and LM Studio work too, but the memory search always uses Ollama.

## 3. RainBox

```bash
git clone https://github.com/neoneye/rainbox-code.git
```

```bash
cd rainbox-code/source
```

```bash
python3 -m venv venv
```

```bash
venv/bin/pip install -r requirements.txt
```

## 4. Start it

```bash
venv/bin/python main.py
```

Open <http://127.0.0.1:5000/>. Warnings in the terminal that Jan, LM Studio, Unsloth Studio or OpenRouter could not be
reached are normal: RainBox looks for all of them, and uses those it finds.

Press Ctrl + C in the terminal to stop it. To start it again, run the same command from `rainbox-code/source`.

## 5. Check it

Open <http://127.0.0.1:5000/settings/doctor>. On a new installation it shows:

- **model_groups** fails. That is expected, and you fix it when you [set up the assistant](assistant.md).
- **embedder** should be fine. If it is not, Ollama is not running, or `embeddinggemma:300m` is missing.
- **python_sandbox** warns. It is optional: it lets the assistant run small Python programs. It needs Node.js, and
  `npm install` in the folder `tools/python_sandbox`.

The Commander is written in Rust and is built the first time you open it, which needs
[Rust](https://www.rust-lang.org/tools/install). Everything else works without it.

## If something is wrong

| What you see | What to do |
|---|---|
| `createdb: command not found` | Run the `export PATH` line above in this terminal |
| It stops with an error about the connection to Postgres | Check that Postgres runs, with `brew services list` |
| An empty page or an error 403 at port 5000 | RainBox is not running. On a Mac, the AirPlay Receiver answers on the same port |
| No models under Settings › Models › Configs | Start Ollama, then press **Reload model list** there |

Next: [Your first chat](first-chat.md).

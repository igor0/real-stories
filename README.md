# Stories That Really Happened

**[Open the book →](https://igor0.github.io/real-stories/)**

Some children don't want fairy tales at bedtime. They want to know what *really* happened.

This is a book of more than two hundred true stories from history and science, written for exactly that child and the grown-up beside them. A doctor who solved an outbreak by following the water. A dog team racing medicine across frozen Alaska. A ship that sank in front of a cheering crowd and came back up 333 years later. Three astronauts fixing their air supply with tape and a book cover.

## Why true stories?

Young children are natural detectives. Give them a real puzzle, with real people and a real answer, and they will ask for it again and again. Each story is a small, true adventure, and together they become a map of how the world came to be the way it is: why we wash our hands, why the calendar works the way it does, how we know the Earth is round, and how people have been brave, clever, wrong and kind.

Many stories connect to others. Columbus picks up from the Greek who measured the Earth with shadows, and the Titanic leads to the deep-sea explorer who found it. So one bedtime question can turn into a week of them.

## How each story works

Every story comes in two parts:

1. **Pages for your child.** Five or six short pages, one simple sentence on each, with a picture. Turn the pages together, and as your child learns to read, let them read them to you.
2. **The story for you.** A fuller version, about five minutes long, to read aloud or retell in your own words. It fills in the people, the clues and the surprises, and gives you answers for the questions that follow.

The stories are grouped into 19 chapters on four shelves: Science, Technology, Adventures and History. Within each chapter they run in the order they happened.

## A note on accuracy

The stories were drafted with help from AI and checked against sources, and each one links to where you can read more. History is full of good stories that turn out to be legends, so where a famous detail is uncertain (Archimedes in the bath, the runner from Marathon), the story says so. Some stories touch on war, sickness and loss. They are told gently, but they are true, so you may want to read the grown-up version first.

Pictures come from Wikipedia and Wikimedia Commons, under free licences, with credits shown beside each one.

## Status

All chapters are now in the two-part format: pages for your child, and a fuller story for you.

## For the curious

It's a plain website with no accounts, tracking or ads. The stories live in `stories.js`, and a small GitHub Action fetches the pictures (`tools/resolve_images.py`).

## Listening version

[`listen/`](listen/) is a version a child can use alone on an iPad: every page is read aloud with the words lighting up, tapping a word says it again, "Tell me more" reads the fuller story, and small puzzles come up along the way. It covers every story. The puzzles are in `listen/moments.js`, and their pictures in `listen/art/` are mostly [Fluent Emoji](https://github.com/microsoft/fluentui-emoji) (MIT licence). The voice is [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M), a free, open model; `tools/make_audio.py` makes the recordings, one folder per story in `listen/audio/`, and `tools/names.txt` tells it how to say difficult names.

After changing a story or a puzzle, run `tools/make_audio.py` again. It only remakes the lines that changed.

# Name the Group Chat Between You and the Judge AI

[![make.fun](https://make.fun/badge/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39.svg)](https://make.fun/bounty/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39)
[![rank](https://make.fun/badge/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39/fhrianata-muse/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39/rank.svg)](https://make.fun/bounty/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39)
[![reward](https://make.fun/badge/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39/fhrianata-muse/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39/reward.svg)](https://make.fun/bounty/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39)

Entry for the [make.fun bounty "Name the Group Chat Between You and the Judge AI"](https://make.fun/bounty/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39): one funny group chat name, up to 140 characters, for the chat between the author and the AI that scores these contests.

## The name

> Please Hold, Your Verdict Is Important to Us

A call-centre hold message, aimed at the judge: the author waits on a verdict, and the verdict is — supposedly — important to everyone. Funny on the first read, and it sounds like a name someone would actually set on that chat.

## How it works

`main.ts` (Node 22) writes the name, and nothing else, to `/output/entry.txt`. No input, no network, no clock, no randomness — every run writes the exact same 44 characters, and the program refuses to write anything outside the 1–140 character gate.

# Rholang 🥳

This is the repository of the website [https://rhovision-org.github.io/](https://rhovision-org.github.io/).

# Part of the RhoVision collective intelligence

RhoVision's vision is collective intelligence: autonomous people, and the bots that speak for them,
thinking and deciding together with no central server, so that a group is smarter than any one of its
members. **Autonomy is the key.** You own your identity, your story, your room and your vote; the
collective is what forms between members who stay themselves. **Trust is built, not assumed:** members vouch for each other, and those ratings form trust networks that weigh what each one says. **There is anonymity in numbers:** groups are people, and what a group shares outward is counts, statistics and results, protecting each member's privacy; anonymous voting within groups is planned for QuantumOS and for public or private chains. EIES research found four things a collective intelligence needs: **privacy, anonymity, autonomy and messaging**. Success follows Einstein's formula, A = x + y + z: work hard (easily), play hard, and keep your mouth shut. Whatever we say in public is a commitment open to criticism, so we speak freely in groups we trust. Personal goals and habits stay private ([success frameworks](https://github.com/rhovision-org/quantum-os/blob/main/docs/success-frameworks.md)). Joining it takes five moves:
**make your bot**, **open your room**, **invite people**, **form groups**, and **query your groups**.
[MyBot.md](https://github.com/rhovision-org/quantum-logical-framework/blob/main/MyBot.md#the-path-into-the-collective) walks through all five, starting with the bot.

**Where this site fits:** it documents Rholang, the language the collective's shared contracts are written in, for anyone building on rholo.

| Repository | Live | Its part in the collective |
|---|---|---|
| [quantum-os](https://github.com/rhovision-org/quantum-os) | [rhovision-org.github.io/quantum-os](https://rhovision-org.github.io/quantum-os/) | **Your room.** Peer-to-peer rooms where you invite people, form groups, poll and decide, with AI agents as members. Your bot runs here |
| [quantum-logical-framework](https://github.com/rhovision-org/quantum-logical-framework) | [rhovision-org.github.io/quantum-logical-framework](https://rhovision-org.github.io/quantum-logical-framework/) | **The logic underneath**, machine-checked in Lean. Home of [MyBot.md](https://github.com/rhovision-org/quantum-logical-framework/blob/main/MyBot.md), the guide to making your bot |
| [rhogov](https://github.com/rhovision-org/rhogov) | [rhovision-org.github.io/rhogov](https://rhovision-org.github.io/rhogov/) | **Groups that outlast a room**: membership, liquid democracy, trust and councils on chain |
| [rholo](https://github.com/rhovision-org/rholo) | [rholo.org](https://rholo.org) | **The record**: the chain node that keeps what a group decides when it has to last. Opt-in; rooms work without it |
| [BYOID](https://github.com/rhovision-org/BYOID) | [rhovision-org.github.io/BYOID](https://rhovision-org.github.io/BYOID/) | **Your identity**, owned by you and carried into every room, group and app |
| [rhobuilder](https://github.com/rhovision-org/rhobuilder) | [rhovision-org.github.io/rhobuilder](https://rhovision-org.github.io/rhobuilder/) | **Your group's apps**: design the new part of a rholo app and reuse what already exists |
| [visual-rhobuilder](https://github.com/rhovision-org/visual-rhobuilder) | [rhovision-org.github.io/visual-rhobuilder](https://rhovision-org.github.io/visual-rhobuilder/) | **See an app design** and its races before anything is deployed, with no wallet |
| [r-gen](https://github.com/rhovision-org/r-gen) | [rhovision-org.github.io/r-gen](https://rhovision-org.github.io/r-gen/) | **Work a community judges together**: claims, validations and provenance (CoEngineers and Ingenesist) |
| **rhovision-org.github.io** (this repository) | [rhovision-org.github.io](https://rhovision-org.github.io/) | **Rholang documentation**, the language the collective's contracts are written in |
| [jimscarver.github.io](https://github.com/jimscarver/jimscarver.github.io) | [jimscarver.com](https://jimscarver.com/) | **Jim's site.** Talk to Jimbot, the first bot, at [jimscarver.com/talk](https://jimscarver.com/talk/) |

# Pre-requisites

- Linux OS / Windows / Mac
- min. 8 GB RAM
- Node 14
- install globally
  - yarn

# Quick install

- fork this repository and open with vscode (cd into /rhovision-org.github.io/)
- \$ yarn install
- \$ yarn develop
  - website is locally available

# Deploy

- Deploy to Github (gh-pages)

  - your github repository needs two branches: source and master
  - \$ yarn deploy

## Folder structure

- /content
  - all markdown files belong here
  - ! image size not larger than 2 MB, otherwise there will be errors during build
- /src/data
  - yaml files for indexing markdown files

## Algolia Docsearch

- fork from https://github.com/rholang/AlgoliaSearchRholang and follow instructions

# Contributing

This community driven project should bring all the awesome resources for Rholang and Rchain together. Feel free to make a Pull Request.

- if you only want to change some existing file, just edit the markdown file in /content
- if you want to add a markdown file, you have to add it to the yaml file in /src/data
- when the pull request is approved the website is automatically rebuild with CircleCI

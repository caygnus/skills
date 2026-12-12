# Caygnus skills

Agent skills we use at [Caygnus](https://caygnus.com) to design and explain our products. They work with Claude Code and any agent that reads `SKILL.md` folders.

| Skill | Use it for |
|---|---|
| [caygnus-design-head](caygnus-design-head/SKILL.md) | A product's brand, from research and positioning to design language, colour, type, logo, app icon and store art, one decision at a time |
| [caygnus-artifact-builder](caygnus-artifact-builder/SKILL.md) | Plan pages, design docs, explainers and walkthroughs as Claude artifacts in Caygnus's house style |

## Install

Copy or link a skill folder into your skills directory:

```bash
git clone https://github.com/caygnus/skills.git ~/src-code/caygnus-skills
```

```bash
ln -s ~/src-code/caygnus-skills/caygnus-design-head ~/.claude/skills/caygnus-design-head
```

```bash
ln -s ~/src-code/caygnus-skills/caygnus-artifact-builder ~/.claude/skills/caygnus-artifact-builder
```

The design head's scripts need Python 3 and, for rendering, Google Chrome.

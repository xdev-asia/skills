# mobile-app-design — xDev Agent Skill

Version 1.0.0 · research baseline 2026-12-28 (iOS 27, Android 17). Design screens that look and behave like an app and not like a website on a phone: six lines before drawing, the anatomy of a screen, what differs between iPhone and Android, old advice that is now wrong, touch, motion, haptics, keyboard, large text and Vietnamese, plus a kit with both phones drawn at real size and a script that photographs a prototype and lists what gives it away as a web page. Works with any framework and with agents that implement the [Agent Skills format](https://agentskills.io/specification). Written in English; output follows the user's language.

## Install
Copy the whole `mobile-app-design/` directory into your agent's skill directory (`.claude/skills/` in Claude Code, `.agents/skills/` in a compatible Codex project). The script needs Node 22 or newer and Chrome, and installs nothing.

Example: `Use mobile-app-design to design the "today" and "add" screens of our medicine reminder for iPhone and Android, light and dark, as an HTML prototype.`

Review: `Our Expo app feels like a website. Use mobile-app-design to review these screenshots and fix the three worst screens.`

## Structure
- SKILL.md: six lines, real parts, a screen from top to bottom, the two systems, touch, real conditions, new look for an app in use, checks
- references/platforms.md: old advice that is now wrong, bars, type, space, colour, sheets and messages, libraries
- references/feel.md: press, swipe, motion values, haptic map, keyboard and fields, states to draw
- references/first-run-and-paying.md: first run, permissions, the paying screen, tricks and the rules they run into, law by place, reminders, rating
- references/outside.md: widget, Live Activity and Live Update, notification, icon and store picture sizes
- references/evidence.md: what was measured, popular claims, what is only this skill's convention
- references/sources.md: links, craft articles, eleven video lessons
- assets/phone-kit.html: iPhone and Android at real size with bars, list, sheet, form, menu, dialog, switch, snackbar; follows the system's dark setting; `?only=ios,and&text=2` shows 200% text
- scripts/phone-check.mjs: pictures in light, dark and on a small phone, and a list of web habits
- evals/: behaviour regression scenarios

## Related
`ui-ux-design` for structure, colour roles, states and wording; `visual-style` for the look; `adaptive-layout-tablet-foldable` for tablets and foldables; `apple-review` for the store's rules.

## Limits
Platform facts age quickly: open Apple's and Google's pages before relying on a number. The kit imitates the systems in CSS and is for mock-ups, not for shipping, and has no date or time picker; Apple publishes no size for its floating bar, so the kit's sizes there are its own. No screen was tried on a real phone or with users. No maker's version of Android was checked. The notes on law are pointers with dates, not legal advice; two of them are second hand and marked so. The library list was read from the registries and not tested.

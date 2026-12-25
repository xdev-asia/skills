# vietnamese-ux-writing — xDev Agent Skill

Version 1.0.0 · research baseline 2026-12-25. Write, translate, repair and review the Vietnamese text of a product: six decisions to make first (how to address readers, whose booking it is, tone marks, one word per thing), what each kind of text must say in which order (errors, payment states, confirmations, empty states), words that can be read two ways, formats, SMS, push, email and Zalo, and a script that reads a string file and counts SMS parts. Works with agents that implement the [Agent Skills format](https://agentskills.io/specification). The skill is written in English; the texts it produces are Vietnamese, and answers follow the user's language.

## Install
Copy the whole `vietnamese-ux-writing/` directory into your agent's skill directory (`.claude/skills/` in Claude Code, `.agents/skills/` in a compatible Codex project). No dependencies. The script needs Node 18 or later, reads files and changes nothing.

Example: `Dùng vietnamese-ux-writing sửa file vi.json này. Chữ đọc như Google dịch, chỗ thì quý khách chỗ thì bạn.`

Review: `Dùng vietnamese-ux-writing viết SMS, thông báo và email cho lịch khám. Con thường đặt cho cha mẹ, SMS tính tiền theo đoạn.`

## Structure
- SKILL.md: six decisions, what each text says, words with two readings, formats, messages, variables, checks
- references/language.md: tone marks, capitals, address, punctuation, NFC, sorting, names
- references/messages.md: SMS lengths, words that change without tone marks, codes, Zalo, push, email, rules in Vietnam
- references/sources.md: links and how each was read
- assets/voice.md: decision sheet to copy into a project (Vietnamese)
- scripts/vi-check.mjs: reads JSON or plain text, lists faults, counts SMS parts, compares variables with a source file
- evals/: behaviour regression scenarios

## Related
`ui-ux-design` for the screens these texts stand in, `font-selection` for Vietnamese letters, `integrations-ux` for the vocabulary of admin consoles. Others have worked on this subject too: [dexter826/ux-copy](https://github.com/dexter826/ux-copy) for Vietnamese and English interface text in code.

## Limits
The script finds patterns; it does not judge meaning, tone or truth. Northern standard spelling; regional words are not covered. Marketing copy, long articles and technical documents are not covered. Legal notes are a reading of public texts on one day, not advice, and a new decree on spam was being drafted.

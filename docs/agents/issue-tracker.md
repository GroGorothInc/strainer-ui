# Issue tracker

Задачи и спецификации frontend ведём в GitHub Issues репозитория `GroGorothInc/strainer-ui`. Используй `gh` из локальной копии. Перед операциями записи проверь целевой репозиторий через `gh repo view --json nameWithOwner`, особенно при работе из форка. В командах ниже цель указана явно.

- Открытые задачи: `gh issue list --repo GroGorothInc/strainer-ui --state open`
- Задача и обсуждение: `gh issue view <number> --repo GroGorothInc/strainer-ui --comments`
- Публикация согласованной задачи или спецификации: `gh issue create --repo GroGorothInc/strainer-ui --title "<title>" --body-file <file>`
- Комментарий: `gh issue comment <number> --repo GroGorothInc/strainer-ui --body-file <file>`
- Изменение меток: `gh issue edit <number> --repo GroGorothInc/strainer-ui --add-label <label>` или `--remove-label <label>`
- Закрытие: `gh issue close <number> --repo GroGorothInc/strainer-ui`

Ход работы отслеживаем на [доске Strainer](https://github.com/orgs/GroGorothInc/projects/1). Поле `Status` принимает значения `Todo`, `In Progress` и `Done`. Метки разбора задач описаны в [triage-labels.md](triage-labels.md).

## Pull requests as a triage surface

**PRs as a request surface: no.**

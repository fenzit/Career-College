# Передача Blueprint в GitHub

## Проверенное состояние

- Репозиторий: `fenzit/Career-College`.
- Локальная ветка: `main`, HEAD `50686d7`, remote `origin`: `https://github.com/fenzit/Career-College.git`.
- GitHub-интеграция видит аккаунт `avaki314` и репозиторий, но попытки создать ветку вернули HTTP 403 (Resource not accessible by integration), в том числе повторно после подтверждения статуса Collaborator.
- Локальная попытка `git switch -c feature/blueprint` не смогла записать ref в защищённый каталог .git. Git по сети не смог разрешить github.com. Поэтому ветка, коммиты, push и Draft PR автоматически не созданы.
- До работ в корне уже были незакоммиченные файлы. Они сохранены. Не используйте `git add .`, `git reset --hard` или принудительный push.

## На вашем ПК, в PowerShell

Открыть терминал обычным способом, с действующей авторизацией GitHub. Выполнять команды последовательно; если какая-либо завершилась с ошибкой — остановиться и проверить причину.

```powershell
Set-Location 'D:\проекты\Career-College'
git status --short
git remote -v
git fetch origin
git branch -a
```

Если ветки ещё нет локально и удалённо, создать её от текущего main, сохранив имеющиеся незакоммиченные файлы:

```powershell
git switch -c feature/blueprint
```

Если ветка уже существует локально, вместо предыдущей команды — `git switch feature/blueprint`. Если только на origin — `git switch --track origin/feature/blueprint`. При конфликте переключения остановитесь: не применяйте принудительное переключение.

Проверьте, что текущая ветка — feature/blueprint, а индекс не содержит чужих уже подготовленных изменений:

```powershell
git branch --show-current
git diff --cached --name-only
```

Если индекс не пуст, не коммитьте его автоматически. Если пуст, можно зафиксировать первый законченный этап:

```powershell
git add -- blueprint-final/.gitignore blueprint-final/site
git diff --cached --stat
git diff --cached --name-only
git commit -m "feat(blueprint): integrate approved career platform prototype"
```

Второй этап — проверка и передача прототипа:

```powershell
git add -- blueprint-final/README.md blueprint-final/REPORT.md blueprint-final/UX-system.md blueprint-final/GITHUB.md blueprint-final/audit/routes.html blueprint-final/audit/scenarios.html blueprint-final/audit/routes-results.json blueprint-final/audit/scenarios-results.json
git diff --cached --stat
git diff --cached --name-only
git commit -m "test(blueprint): add browser checks and prototype handoff"
git status --short
git push -u origin feature/blueprint
```

Скриншоты, архив, временные профили браузера и исходный архив исключены локальным .gitignore. Они остаются на диске и в демонстрационном ZIP. Проверьте, что каждый коммит касается только путей blueprint-final. Автор определяется вашей действующей конфигурацией Git; ничего менять не нужно.

## Draft Pull Request

Если установлен и авторизован GitHub CLI:

```powershell
gh auth status
gh pr create --repo fenzit/Career-College --base main --head feature/blueprint --draft --title "feat: approved Blueprint career platform prototype" --body "Separate offline Blueprint prototype: public pages, student/company/coordinator workflows, browser checks and handoff documentation. Published main remains unchanged."
```

Или откройте после успешного push [сравнение веток](https://github.com/fenzit/Career-College/compare/main...feature/blueprint?expand=1), выберите создание чернового Pull Request. Не выполняйте Merge.

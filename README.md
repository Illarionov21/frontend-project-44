# Brain Games — Игры разума

[![hexlet-check](https://github.com/Illarionov21/frontend-project-44/actions/workflows/hexlet-check.yml/badge.svg)](https://github.com/Illarionov21/frontend-project-44/actions)

Brain Games — набор из пяти консольных математических игр, 
написанных на JavaScript в рамках обучения на Хекслете.

Каждая игра предлагает пользователю решить несколько задач.
Для победы необходимо дать три правильных ответа подряд.
При неправильном ответе игра завершается.

## Игры

| Команда | Описание |
| --- | --- |
| `brain-even` | Определение чётности числа |
| `brain-calc` | Вычисление арифметического выражения |
| `brain-gcd` | Поиск наибольшего общего делителя |
| `brain-progression` | Поиск пропущенного числа в прогрессии |
| `brain-prime` | Определение простого числа |

## Технологии

- JavaScript (ES Modules)
- Node.js
- npm
- Readline Sync
- Oxlint и Oxfmt
- Git и GitHub Actions

## Установка

Для запуска проекта необходимы Node.js и npm.

```bash
git clone https://github.com/Illarionov21/frontend-project-44.git
cd frontend-project-44
npm install
npm link
```

## Использование

Для запуска игры введите соответствующую команду в терминале:

```bash
brain-even
brain-calc
brain-gcd
brain-progression
brain-prime
```

### Пример игры (Скоро появится asciinema к каждой игре)

```text
$ brain-prime

Welcome to the Brain Games!
May I have your name? Nikita
Hello, Nikita!
Answer "yes" if given number is prime. Otherwise answer "no".

Question: 7
Your answer: yes
Correct!

Question: 25
Your answer: no
Correct!

Question: 13
Your answer: yes
Correct!

Congratulations, Nikita!
```

## Структура проекта

```text
frontend-project-44/
├── bin/              # Точки входа для каждой игры
├── games/            # Игровая логика и алгоритмы
├── src/              # Общий игровой движок
├── .github/          # Автоматические проверки
├── Makefile          # Команды для разработки
├── package.json      # Конфигурация и зависимости
└── README.md
```

В основе проекта лежит единый игровой движок,
который отвечает за взаимодействие с пользователем,
проверку ответов и управление игровыми раундами.
Логика каждой игры вынесена в отдельный модуль.

## Проверка качества кода

```bash
make lint
```

---

Учебный проект программы
[«Фронтенд-разработчик»](https://ru.hexlet.io/programs/frontend)
на Хекслете.
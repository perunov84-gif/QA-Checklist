# QA Checklist Assistant (React Native)

Мобильное приложение для Android и iOS, помогающее QA‑тестировщикам быстро получать релевантные чек‑листы (cheat‑листы) через серию уточняющих вопросов и сохранять их для дальнейшего использования.

## Основные возможности

- Интерактивное дерево уточняющих вопросов (например: Web / Mobile / Frontend / Backend → дальше ветвление).
- Автоматическая генерация чек‑листов на основе выбранных ответов.
- Сохранение чек‑листов в приложении (избранное / закладки).
- Поделиться чек‑листом (системный Share — Telegram, email и др.).
- Работа без сети (доступ к ранее сохранённым чек‑листам).

## Стек технологий

- **Фреймворк:** React Native (последняя стабильная версия, New Architecture).
- **Язык:** JavaScript (с возможностью миграции на TypeScript).
- **Навигация:** React Navigation.
- **Управление состоянием:** React Context / Redux Toolkit (уточняется).
- **Хранение данных:** AsyncStorage или MMKV для локального сохранения чек‑листов.
- **Сборка:** React Native CLI (Android Studio / Xcode). Expo опционально.

## Структура проекта

```bash
qa-checklist-assistant/
├── android/              # Android-проект (авто‑генерируемый)
├── ios/                  # iOS-проект (авто‑генерируемый)
├── src/
│   ├── screens/
│   │   ├── OnboardingScreen/
│   │   ├── QuestionFlowScreen/
│   │   ├── ChecklistResultScreen/
│   │   ├── SavedChecklistsScreen/
│   │   └── SettingsScreen/
│   ├── components/
│   │   ├── QuestionCard/
│   │   ├── AnswerOption/
│   │   ├── ChecklistItem/
│   │   └── EmptyState/
│   ├── data/
│   │   ├── questions-tree.json   # дерево вопросов/ответов
│   │   └── checklist-templates/  # шаблоны чек-листов
│   ├── hooks/
│   │   └── useQuestionFlow.js
│   ├── context/
│   │   └── ChecklistContext.js
│   ├── services/
│   │   └── shareService.js       # шаринг в систему (Telegram/email/и т.п.)
│   ├── utils/
│   │   └── checklistGenerator.js # логика сборки чек-листа из ответов
│   └── App.js
├── .gitignore
├── package.json
└── README.md

Для debug-сборки Android Gradle Plugin создаёт локальный ключ. Release собирается без подписи. Для распространения настройте собственную подпись вне репозитория.

## Проверка зависимостей

Используйте Node.js 22.11 или новее. Установите версии из lock-файла командой `npm ci`. Запустите `npm audit`, `npm run lint`, `npx tsc --noEmit` и `npm test -- --runInBand`.

Для iOS нужны macOS, Xcode, Ruby 3.1 или новее и Bundler. Из корня выполните `bundle install`, затем в каталоге `ios` выполните `bundle exec pod install`. CocoaPods Core требует ActiveSupport ниже 8. Не подставляйте непроверенные внешние данные в конфигурацию сборки.

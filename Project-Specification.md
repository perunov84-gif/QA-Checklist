# Project Specification — QA Checklist Assistant

## 1. Цель проекта

Мобильное приложение (Android + iOS) для QA-тестировщиков. Пользователь проходит дерево уточняющих вопросов (тип проекта, платформа, область тестирования) и получает релевантный чек-лист. Чек-листы можно сохранять и шарить.

## 2. Целевая аудитория

- QA-инженеры и тестировщики
- Разработчики, проводящие собственное тестирование
- Тим-лиды, ведущие ревью качества

## 3. Функциональные требования

### MVP (v1.0)

| # | Функция | Приоритет |
|---|---------|-----------|
| F1 | Дерево уточняющих вопросов (Web / Mobile / Frontend / Backend) | Must |
| F2 | Генерация чек-листа по результатам прохождения дерева | Must |
| F3 | Просмотр чек-листа с возможностью отмечать пункты | Must |
| F4 | Сохранение чек-листа в локальное хранилище | Must |
| F5 | Список сохранённых чек-листов | Must |
| F6 | Шаринг чек-листа (системный Share API) | Should |
| F7 | Онбординг (первый запуск) | Should |
| F8 | Работа без сети | Must |

### v1.1 (после MVP)

- Поиск по сохранённым чек-листам
- Кастомные заметки к пунктам
- Экспорт в PDF / Markdown
- Синхронизация через облако (опционально)

## 4. Архитектура

### 4.1 Стек

- **React Native 0.84** + JavaScript
- **React Navigation 7** (Native Stack)
- **React Context** — глобальное состояние
- **AsyncStorage** — локальное сохранение чек-листов

### 4.2 Структура экранов

```
OnboardingScreen       → первый запуск, объяснение приложения
QuestionFlowScreen     → прохождение дерева вопросов
ChecklistResultScreen  → просмотр и отметка пунктов чек-листа
SavedChecklistsScreen  → список сохранённых чек-листов
```

### 4.3 Структура данных

**Дерево вопросов** (`src/data/questions-tree.json`):
```json
{
  "nodes": {
    "<nodeId>": {
      "id": "string",
      "type": "question" | "result",
      "text": "string",
      "options": [{ "label": "string", "nextId": "string" }],
      "checklistId": "string | null"
    }
  },
  "rootId": "root"
}
```

**Шаблон чек-листа** (`src/data/checklist-templates/<id>.json`):
```json
{
  "id": "string",
  "title": "string",
  "description": "string",
  "sections": [
    {
      "title": "string",
      "items": [{ "id": "string", "text": "string", "priority": "high|medium|low" }]
    }
  ]
}
```

**Сохранённый чек-лист** (в AsyncStorage):
```json
{
  "id": "uuid",
  "templateId": "string",
  "title": "string",
  "createdAt": "ISO string",
  "checkedItems": ["itemId1", "itemId2"]
}
```

## 5. Навигационный граф

```
[Onboarding] → [QuestionFlow] → [ChecklistResult] → [SavedChecklists]
                    ↑                                       ↓
                    └───────────────────────────────────────┘
                              (начать заново)
```

## 6. Нефункциональные требования

- Работа без сети (все данные локальные)
- Поддержка Android 8+ и iOS 14+
- Отклик UI < 100ms на навигацию
- Размер приложения < 20 MB

## 7. Текущий статус

- [x] Проект инициализирован (RN 0.84, JS)
- [x] Установлен React Navigation
- [ ] Базовые экраны-заглушки
- [ ] Дерево вопросов (MVP: Web/Mobile/Frontend/Backend)
- [ ] Первый шаблон чек-листа (web_spa_basic)
- [ ] ChecklistContext
- [ ] Логика прохождения дерева (useQuestionFlow)
- [ ] Сохранение / загрузка из AsyncStorage
- [ ] Share API

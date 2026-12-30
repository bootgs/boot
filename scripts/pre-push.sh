#!/bin/bash

LOG_TAG="[plugin husky:pre-push]"


# Переход в корневой каталог
# Используем команду git для поиска корня проекта, где лежит package.json
PROJECT_ROOT=$(git rev-parse --show-toplevel 2>/dev/null)
if [ $? -ne 0 ]; then
  echo " ✗ Error: Cannot find project root (not a Git repository)."
  exit 1
fi
cd "$PROJECT_ROOT" || exit 1
echo "$LOG_TAG: Working directory set to $(pwd)"
echo ""


# Проверка на наличие node_modules
echo "$LOG_TAG: Checking for node_modules..."
if [ ! -d "node_modules" ]; then
  echo " ✗ Error: Missing node_modules. Please run 'pnpm install' first."
  exit 1
fi
echo " ✓ Done."
echo ""


# Проверка оставшихся уязвимостей
pnpm audit --audit-level=high
if [ $? -ne 0 ]; then
  echo " ✗ Error: Unfixable high-severity vulnerabilities found."
fi
echo " ✓ Done."
echo ""


# Проверка типов TypeScript (без компиляции)
echo "$LOG_TAG: Running tsc..."
pnpm run type:check
if [ $? -ne 0 ]; then
  echo " ✗ Error: TypeScript check failed."
  exit 1
fi
echo " ✓ Done."
echo ""


# Линтинг
echo "$LOG_TAG: Running lint..."
pnpm run lint:fix
if [ $? -ne 0 ]; then
  echo " ✗ Error: Linting failed."
  exit 1
fi
echo " ✓ Done."
echo ""


# Форматирование
echo "$LOG_TAG: Running format..."
pnpm run format:fix
if [ $? -ne 0 ]; then
  echo " ✗ Error: Formatting failed."
  exit 1
fi
echo " ✓ Done."
echo ""


# Запуск тестов
echo "$LOG_TAG: Running test..."
pnpm run test
if [ $? -ne 0 ]; then
  echo " ✗ Error: Test failed."
  exit 1
fi
echo " ✓ Done."
echo ""


echo "$LOG_TAG: All checks passed successfully."
exit 0
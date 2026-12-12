import type { Project } from "@/lib/projects";

// ============================================================================
//  Канонический порядок каталога проектов. Одна чистая функция — её вызывают
//  и mock-режим, и (в будущем) реальный API, компоненты о сортировке не знают.
//
//  Группы по названию (title, после trim):
//    0 — начинается с цифры;
//    1 — содержит латинские буквы (и не попал в группу 0);
//    2 — все остальные.
//  Внутри группы — естественный порядок: "Дом 2" раньше "Дом 10".
//
//  Латинскими считаем ASCII-буквы и расширения Latin-1 Supplement /
//  Latin Extended-A/B (например "é", "ł"), кириллица сюда не входит.
// ============================================================================

const LEADING_DIGIT = /^\d/;
const LATIN_LETTER = /[A-Za-z\u00C0-\u024F\u1E00-\u1EFF]/;

function titleGroup(title: string): 0 | 1 | 2 {
  const trimmed = title.trim();
  if (LEADING_DIGIT.test(trimmed)) return 0;
  if (LATIN_LETTER.test(trimmed)) return 1;
  return 2;
}

function compareTitles(a: string, b: string): number {
  return a.trim().localeCompare(b.trim(), "ru", { numeric: true });
}

/**
 * Сортирует проекты в каноническом порядке каталога.
 * Новый массив — входной список не мутируется (Array.prototype.sort in-place).
 */
export function sortProjects(projects: readonly Project[]): Project[] {
  return [...projects].sort((a, b) => {
    const byGroup = titleGroup(a.title) - titleGroup(b.title);
    if (byGroup !== 0) return byGroup;
    return compareTitles(a.title, b.title);
  });
}
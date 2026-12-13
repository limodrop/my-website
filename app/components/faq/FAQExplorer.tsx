"use client";

import { useMemo, useState } from "react";
import { Icons } from "@/app/components/Icons";

export interface FAQExplorerItem {
  question: string;
  answer: string;
}

export interface FAQExplorerCategory {
  id: string;
  name: string;
  icon: keyof typeof Icons;
  faqs: FAQExplorerItem[];
}

interface FAQExplorerLabels {
  searchPlaceholder: string;
  clearSearch: string;
  questionCount: string;
  questionsCount: string;
  searchResults: string;
  noResults: string;
  noResultsHint: string;
  expandQuestion: string;
  collapseQuestion: string;
}

interface FAQExplorerProps {
  categories: FAQExplorerCategory[];
  labels: FAQExplorerLabels;
  locale: string;
}

export function FAQExplorer({ categories, labels, locale }: FAQExplorerProps) {
  const [selectedCategory, setSelectedCategory] = useState(categories[0]?.id ?? "");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedQuestion, setExpandedQuestion] = useState<string | null>(null);

  const normalizedQuery = searchQuery.trim().toLocaleLowerCase(locale);
  const isSearching = normalizedQuery.length > 0;

  const matchingCategories = useMemo(() => {
    return categories.map((category) => ({
      ...category,
      faqs: category.faqs.filter((faq) => {
        if (!isSearching) return true;
        return `${faq.question} ${faq.answer}`.toLocaleLowerCase(locale).includes(normalizedQuery);
      }),
    }));
  }, [categories, isSearching, locale, normalizedQuery]);

  const visibleCategories = isSearching
    ? matchingCategories.filter((category) => category.faqs.length > 0)
    : matchingCategories.filter((category) => category.id === selectedCategory);

  const renderedCategories = isSearching ? visibleCategories : matchingCategories;

  const visibleQuestionCount = visibleCategories.reduce((total, category) => total + category.faqs.length, 0);
  const selectedCategoryData = categories.find((category) => category.id === selectedCategory);

  const toggleQuestion = (questionKey: string) => {
    setExpandedQuestion((current) => (current === questionKey ? null : questionKey));
  };

  const selectCategory = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setSearchQuery("");
    setExpandedQuestion(null);
  };

  return (
    <section dir={locale === "ar" ? "rtl" : "ltr"} aria-label="FAQ explorer">
      <div className="relative mb-7">
        <label htmlFor="faq-search" className="sr-only">
          {labels.searchPlaceholder}
        </label>
        <Icons.search
          aria-hidden="true"
          className="pointer-events-none absolute start-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--textMuted)]"
        />
        <input
          id="faq-search"
          type="search"
          value={searchQuery}
          onChange={(event) => {
            setSearchQuery(event.target.value);
            setExpandedQuestion(null);
          }}
          placeholder={labels.searchPlaceholder}
          className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] py-3.5 ps-12 pe-12 text-[var(--text)] shadow-sm outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/20"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setExpandedQuestion(null);
            }}
            aria-label={labels.clearSearch}
            className="absolute end-3 top-1/2 -translate-y-1/2 rounded-md p-2 text-[var(--textMuted)] transition hover:bg-[var(--background)] hover:text-[var(--text)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
          >
            <Icons.close aria-hidden="true" className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="mb-9 grid grid-cols-2 gap-3 md:grid-cols-3">
        {categories.map((category) => {
          const CategoryIcon = Icons[category.icon];
          const isSelected = category.id === selectedCategory && !isSearching;

          return (
            <button
              key={category.id}
              type="button"
              onClick={() => selectCategory(category.id)}
              aria-pressed={isSelected}
              className={`group min-h-[104px] rounded-xl border p-4 text-start transition focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:ring-offset-2 sm:min-h-[116px] ${
                isSelected
                  ? "border-[var(--primary)] bg-[var(--primary)] text-white shadow-md"
                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:-translate-y-0.5 hover:border-[var(--primary)] hover:shadow-sm"
              }`}
            >
              <span className="flex items-start justify-between gap-2">
                <CategoryIcon aria-hidden="true" className={`h-5 w-5 ${isSelected ? "text-white" : "text-[var(--primary)]"}`} />
                <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${isSelected ? "bg-white/15 text-white" : "bg-[var(--background)] text-[var(--textMuted)]"}`}>
                  {category.faqs.length}
                </span>
              </span>
              <span className="mt-3 block text-sm font-semibold leading-snug sm:text-base">{category.name}</span>
            </button>
          );
        })}
      </div>

      <div aria-live="polite" className="mb-4 flex items-baseline justify-between gap-4">
        <h2 className="text-xl font-semibold text-[var(--text)] sm:text-2xl">
          {isSearching ? labels.searchResults : selectedCategoryData?.name}
        </h2>
        <span className="shrink-0 text-sm text-[var(--textMuted)]">
          {visibleQuestionCount} {visibleQuestionCount === 1 ? labels.questionCount : labels.questionsCount}
        </span>
      </div>

      {visibleQuestionCount === 0 ? (
        <div className="rounded-xl border border-dashed border-[var(--border)] bg-[var(--surface)] px-5 py-10 text-center">
          <p className="font-semibold text-[var(--text)]">{labels.noResults}</p>
          <p className="mt-1 text-sm text-[var(--textMuted)]">{labels.noResultsHint}</p>
        </div>
      ) : (
        <div className="space-y-3">
          {renderedCategories.map((category) => {
            const categoryIsVisible = isSearching || category.id === selectedCategory;

            return (
              <div key={category.id} hidden={!categoryIsVisible}>
                {category.faqs.map((faq, index) => {
              const questionKey = `${category.id}-${index}-${faq.question}`;
              const isExpanded = expandedQuestion === questionKey;
              const answerId = `faq-answer-${category.id}-${index}`;

                  return (
                <div key={questionKey} className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
                  <button
                    type="button"
                    onClick={() => toggleQuestion(questionKey)}
                    aria-expanded={isExpanded}
                    aria-controls={answerId}
                    aria-label={isExpanded ? labels.collapseQuestion : labels.expandQuestion}
                    className="flex min-h-[52px] w-full items-center justify-between gap-4 px-4 py-3 text-start font-semibold text-[var(--text)] transition hover:bg-[var(--background)] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[var(--primary)] sm:px-5"
                  >
                    <span>{faq.question}</span>
                    {isExpanded ? <Icons.minus aria-hidden="true" className="h-5 w-5 shrink-0 text-[var(--primary)]" /> : <Icons.plus aria-hidden="true" className="h-5 w-5 shrink-0 text-[var(--primary)]" />}
                  </button>
                  <div id={answerId} hidden={!isExpanded} className="border-t border-[var(--border)] px-4 pb-4 pt-3 text-sm leading-7 text-[var(--textMuted)] sm:px-5">
                    {faq.answer}
                  </div>
                </div>
              );
                })}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

"use client";

import type {
  ContentBlock,
  LanguageKey,
  MultiLangText,
} from "@/content/sections";

const getText = (value: MultiLangText, language: LanguageKey) =>
  value[language] ?? value.en;

interface SectionBlocksProps {
  blocks: ContentBlock[];
  language: LanguageKey;
  isRtl: boolean;
}

export function SectionBlocks({ blocks, language, isRtl }: SectionBlocksProps) {
  return (
    <div className={`space-y-6 ${isRtl ? "font-arabic" : ""}`}>
      {blocks.map((block, index) => {
        switch (block.type) {
          case "paragraph":
            return (
              <p
                key={index}
                className="max-w-4xl text-base leading-7 text-gray-700 md:text-lg"
              >
                {getText(block.text, language)}
              </p>
            );
          case "bullet-list":
            return (
              <div key={index} className="space-y-2">
                {block.title ? (
                  <h4 className="text-sm font-semibold uppercase tracking-wide text-primary">
                    {getText(block.title, language)}
                  </h4>
                ) : null}
                <ul className="grid gap-2 md:grid-cols-2">
                  {block.items.map((item, idx) => (
                    <li
                      key={idx}
                      className="relative rounded-lg bg-white/80 p-3 text-sm leading-6 shadow-sm ring-1 ring-primary/10"
                    >
                      {getText(item, language)}
                    </li>
                  ))}
                </ul>
              </div>
            );
          case "key-value":
            return (
              <dl
                key={index}
                className="grid gap-4 rounded-xl bg-white/80 p-4 shadow-sm ring-1 ring-primary/10 md:grid-cols-3"
              >
                {block.items.map((item, idx) => (
                  <div key={idx} className="space-y-1">
                    <dt className="text-sm font-semibold text-primary">
                      {getText(item.key, language)}
                    </dt>
                    <dd className="text-sm text-gray-700">
                      {getText(item.value, language)}
                    </dd>
                  </div>
                ))}
              </dl>
            );
          case "code":
            return (
              <div key={index} className="space-y-2">
                {block.label ? (
                  <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                    {getText(block.label, language)}
                  </span>
                ) : null}
                <pre className="max-h-[420px] overflow-auto rounded-xl bg-gray-900/95 p-4 text-sm text-primary-foreground">
                  <code>{getText(block.code, language)}</code>
                </pre>
              </div>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}

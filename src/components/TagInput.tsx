import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';

const SUGGESTED_SKILLS = [
  'JavaScript',
  'TypeScript',
  'Python',
  'React',
  'Tailwind CSS',
  'Node.js',
  'SQL',
  'PostgreSQL',
  'Figma',
  'Git',
  'Next.js',
  'Laravel',
  'PHP',
  'Java',
  'Flutter',
  'Docker',
];

interface TagInputProps {
  tags: string[];
  onChange: (nextTags: string[]) => void;
  error?: string;
}

export const TagInput: React.FC<TagInputProps> = ({ tags, onChange, error }) => {
  const [inputValue, setInputValue] = useState('');

  const addTag = (raw: string) => {
    const cleaned = raw.trim();
    if (!cleaned) return;
    const exists = tags.some(
      (t) => t.toLowerCase() === cleaned.toLowerCase()
    );
    if (!exists) {
      onChange([...tags, cleaned]);
    }
    setInputValue('');
  };

  const removeTag = (indexToRemove: number) => {
    onChange(tags.filter((_, i) => i !== indexToRemove));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addTag(inputValue);
    } else if (e.key === 'Backspace' && !inputValue && tags.length > 0) {
      removeTag(tags.length - 1);
    }
  };

  const filteredSuggestions = SUGGESTED_SKILLS.filter((skill) => {
    const alreadyAdded = tags.some(
      (t) => t.toLowerCase() === skill.toLowerCase()
    );
    if (alreadyAdded) return false;
    if (!inputValue.trim()) return true;
    return skill.toLowerCase().includes(inputValue.trim().toLowerCase());
  });

  return (
    <div className="space-y-4">
      <div>
        <div className="flex items-center justify-between">
          <label
            htmlFor="skill-tag-input"
            className="block text-sm font-semibold text-[#0F172A]"
          >
            Keahlian Teknis <span className="text-rose-600">*</span>
          </label>
          <span
            className={`text-xs font-medium ${
              tags.length >= 3 ? 'text-emerald-700' : 'text-slate-500'
            }`}
          >
            {tags.length}/3 minimal
          </span>
        </div>
        <p className="mt-1 text-xs text-slate-500">
          Ketik nama keahlian lalu tekan <kbd className="rounded border border-slate-300 bg-slate-100 px-1.5 py-0.5 font-mono text-[11px]">Enter</kbd>, atau klik saran di bawah.
        </p>

        <div className="mt-2 flex gap-2">
          <input
            id="skill-tag-input"
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Contoh: React, Python, SQL..."
            className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
              error
                ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200'
                : 'border-slate-300 focus:border-[#2563EB] focus:ring-blue-200'
            }`}
          />
          <button
            type="button"
            onClick={() => addTag(inputValue)}
            disabled={!inputValue.trim()}
            className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-[#1E3A8A] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#2563EB] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Tambah</span>
          </button>
        </div>

        {error && (
          <p role="alert" className="mt-1.5 text-xs font-medium text-rose-600">
            {error}
          </p>
        )}
      </div>

      {/* Daftar Tag Terpilih */}
      {tags.length > 0 && (
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Keahlian Terpilih ({tags.length})
          </p>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag, idx) => (
              <span
                key={`${tag}-${idx}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-sm font-medium text-[#1E3A8A]"
              >
                <span>{tag}</span>
                <button
                  type="button"
                  onClick={() => removeTag(idx)}
                  aria-label={`Hapus keahlian ${tag}`}
                  className="rounded-full p-0.5 text-blue-600 transition hover:bg-blue-200/70 hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Saran Otomatis */}
      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
          Saran Populer (klik untuk menambahkan)
        </p>
        <div className="flex flex-wrap gap-1.5">
          {filteredSuggestions.slice(0, 12).map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => addTag(suggestion)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 transition hover:border-[#2563EB] hover:bg-blue-50 hover:text-[#1E3A8A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            >
              <Plus className="h-3 w-3 text-slate-400" aria-hidden="true" />
              <span>{suggestion}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

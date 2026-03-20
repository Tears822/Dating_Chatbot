"use client";

import type { UserPreferences } from "@/lib/api";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  preferences: UserPreferences | null;
  onSave: (prefs: UserPreferences) => void;
}

const GENDERS: { value: "male" | "female"; label: string }[] = [
  { value: "female", label: "Female" },
  { value: "male", label: "Male" },
];

const PERSONALITIES: { value: UserPreferences["personalityStyle"]; label: string }[] = [
  { value: "caring", label: "Caring" },
  { value: "playful", label: "Playful" },
  { value: "funny", label: "Funny" },
  { value: "soft", label: "Soft" },
  { value: "dominant", label: "Dominant" },
];

export function SettingsModal({ isOpen, onClose, preferences, onSave }: Props) {
  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const gender = (form.querySelector('[name="gender"]') as HTMLSelectElement)?.value as "male" | "female" | "";
    const personalityStyle = (form.querySelector('[name="personalityStyle"]') as HTMLSelectElement)?.value as UserPreferences["personalityStyle"] | "";
    onSave({
      gender: gender || undefined,
      personalityStyle: personalityStyle || undefined,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0a0612]/80 p-4 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Companion settings"
    >
      <div
        className="settings-modal-panel w-full max-w-sm rounded-[1.35rem] p-[1px] shadow-[0_0_0_1px_rgba(255,255,255,0.06),0_25px_80px_-20px_rgba(124,58,237,0.45)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="rounded-[1.3rem] border border-white/10 bg-surface/95 p-6 backdrop-blur-xl">
        <h2 className="mb-1 text-lg font-bold text-white">Companion settings</h2>
        <p className="mb-5 text-xs text-text-secondary">Tune how your AI partner feels—same look as the landing app.</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="gender" className="block text-sm font-medium text-text-secondary mb-1">
              Companion gender
            </label>
            <select
              id="gender"
              name="gender"
              defaultValue={preferences?.gender ?? ""}
              className="w-full rounded-xl bg-surface-light border border-primary/20 text-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary/50"
            >
              <option value="">No preference</option>
              {GENDERS.map((g) => (
                <option key={g.value} value={g.value}>
                  {g.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="personalityStyle" className="block text-sm font-medium text-text-secondary mb-1">
              Personality style
            </label>
            <select
              id="personalityStyle"
              name="personalityStyle"
              defaultValue={preferences?.personalityStyle ?? ""}
              className="w-full rounded-xl bg-surface-light border border-primary/20 text-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary/50"
            >
              <option value="">Default</option>
              {PERSONALITIES.map((p) => (
                <option key={p.value} value={p.value}>
                  {p.label}
                </option>
              ))}
            </select>
          </div>
          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-xl bg-surface-light border border-primary/20 px-4 py-2 text-text-secondary hover:text-white hover:border-primary/40 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 rounded-xl bg-gradient-to-r from-primary to-secondary px-4 py-2 text-white font-bold hover:scale-[1.02] hover:shadow-glow-pink transition-all"
            >
              Save
            </button>
          </div>
        </form>
        </div>
      </div>
    </div>
  );
}

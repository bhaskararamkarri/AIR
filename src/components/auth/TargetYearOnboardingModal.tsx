import { useState, type FormEvent } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { ArrowRight, Check } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { AirBrandMark } from '../shared/AirBrandMark';

export const TARGET_NEET_YEARS = [
  { year: 2026, hint: 'Upcoming attempt' },
  { year: 2027, hint: 'Class 12 / Dropper' },
  { year: 2028, hint: 'Class 11 start' },
  { year: 2029, hint: 'Early foundation' },
] as const;

export function TargetYearOnboardingModal() {
  const { user, profile, needsTargetYearOnboarding, completeTargetYearOnboarding } = useAuth();
  const [selectedYear, setSelectedYear] = useState<number | null>(profile?.target_year ?? null);
  const [nameInput, setNameInput] = useState(profile?.full_name ?? '');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!needsTargetYearOnboarding) return null;

  const missingDisplayName =
    !(profile?.full_name ?? '').trim() ||
    (user?.phone && profile?.full_name?.trim() === user.phone);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedYear) {
      setError('Select the NEET-UG year you are preparing for.');
      return;
    }
    setSaving(true);
    setError(null);
    try {
      await completeTargetYearOnboarding(
        selectedYear,
        missingDisplayName && nameInput.trim() ? nameInput.trim() : undefined,
      );
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : typeof err === 'object' &&
              err !== null &&
              'message' in err &&
              typeof (err as { message: unknown }).message === 'string'
            ? (err as { message: string }).message
            : 'Unable to save your target year.';
      setError(msg || 'Unable to save your target year.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog.Root open>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px]" />
        <Dialog.Content
          aria-describedby="neet-year-onboarding-desc"
          onEscapeKeyDown={(e) => e.preventDefault()}
          onPointerDownOutside={(e) => e.preventDefault()}
          className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-2xl focus:outline-none"
        >
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <div className="flex items-center gap-2.5">
                <AirBrandMark size={32} />
                <span className="text-xs font-semibold tracking-tight text-[var(--text-primary)]">
                  AIR <span className="ml-1 font-mono text-[10px] font-normal text-[var(--text-muted)]">NEET-UG</span>
                </span>
              </div>
              <Dialog.Title className="text-lg font-semibold tracking-tight text-[var(--text-primary)]">
                Which year are you preparing for NEET-UG?
              </Dialog.Title>
              <Dialog.Description
                id="neet-year-onboarding-desc"
                className="text-xs leading-relaxed text-[var(--text-secondary)]"
              >
                This personalizes your study plan and goal tracking. You can update it anytime in Profile settings
              </Dialog.Description>
            </div>

            {missingDisplayName && (
              <div className="space-y-1.5">
                <label
                  htmlFor="onboarding-name"
                  className="block text-xs font-medium text-[var(--text-secondary)]"
                >
                  Your name (optional)
                </label>
                <input
                  id="onboarding-name"
                  type="text"
                  placeholder="Enter your name"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  className="h-11 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                />
              </div>
            )}

            <div role="radiogroup" aria-label="Target NEET-UG exam year" className="grid grid-cols-2 gap-2.5">
              {TARGET_NEET_YEARS.map((item) => {
                const active = selectedYear === item.year;
                return (
                  <button
                    key={item.year}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => {
                      setSelectedYear(item.year);
                      setError(null);
                    }}
                    className={`interactive-control flex flex-col items-start gap-1 rounded-xl border p-3.5 text-left ${
                      active
                        ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between">
                      <span className="font-mono text-base font-semibold text-[var(--text-primary)] tabular-nums">
                        NEET {item.year}
                      </span>
                      {active && (
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--accent-primary)] text-white">
                          <Check className="h-3 w-3" strokeWidth={2.5} />
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-[var(--text-secondary)]">{item.hint}</span>
                  </button>
                );
              })}
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-lg border border-[var(--semantic-neg)]/40 bg-[var(--semantic-neg-soft)] p-2.5 text-xs text-[var(--semantic-neg)]"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={saving || !selectedYear}
              className="interactive-control flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[var(--cta-bg)] text-sm font-medium text-[var(--cta-fg)] disabled:opacity-50"
            >
              <span>{saving ? 'Saving goal...' : 'Continue to study desk'}</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { FORM_SUBJECT_OPTIONS } from "@/lib/content";

type Status = "idle" | "sending" | "success" | "error";

function formatPhone(value: string): string {
  const digits = value.replace(/\D/g, "").replace(/^8/, "7").slice(0, 11);
  if (!digits) return "";

  let result = "+7";
  if (digits.length > 1) result += ` (${digits.slice(1, 4)}`;
  if (digits.length >= 4) result += `) ${digits.slice(4, 7)}`;
  if (digits.length >= 7) result += `-${digits.slice(7, 9)}`;
  if (digits.length >= 9) result += `-${digits.slice(9, 11)}`;
  return result;
}

function isValidPhone(value: string): boolean {
  return value.replace(/\D/g, "").length === 11;
}

const inputClass =
  "h-12 w-full rounded-[8px] border border-ink/20 bg-white px-4 text-base text-ink placeholder:text-muted/70 focus:border-wood";

// Адрес формы Formspree. Задаётся в .env.local: NEXT_PUBLIC_FORM_ENDPOINT
const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "";

// Простое суточное ограничение: не более N отправок с одного браузера в сутки.
const DAILY_LIMIT = 10;
const STORAGE_KEY = "lead-form:daily";

function getUsedToday(): number {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return 0;
    const { date, count } = JSON.parse(raw) as { date: string; count: number };
    if (date !== new Date().toDateString()) return 0;
    return count;
  } catch {
    return 0;
  }
}

function bumpUsedToday(): void {
  const count = getUsedToday() + 1;
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ date: new Date().toDateString(), count }),
    );
  } catch {
    // localStorage может быть недоступен — молча игнорируем
  }
}

type FormspreeError = { field: string; message: string } | string;

export default function LeadForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState<string>(FORM_SUBJECT_OPTIONS[0]);
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  const isBusy = status === "sending";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!name.trim()) {
      setError("Укажите имя");
      return;
    }
    if (!isValidPhone(phone)) {
      setError("Укажите телефон полностью");
      return;
    }
    if (!consent) {
      setError("Нужно согласие на обработку персональных данных");
      return;
    }
    const formData = new FormData(event.currentTarget);
    if (String(formData.get("_gotcha") ?? "").trim()) {
      // Бот заполнил скрытое honeypot-поле — тихо «отправляем», ничего не делая.
      setStatus("success");
      return;
    }
    if (getUsedToday() >= DAILY_LIMIT) {
      setStatus("error");
      setError(
        "Слишком много заявок с этого устройства за сутки. Попробуйте завтра.",
      );
      return;
    }

    setStatus("sending");
    try {
      if (!FORM_ENDPOINT) {
        throw new Error("Форма не настроена: укажите NEXT_PUBLIC_FORM_ENDPOINT");
      }

      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          subject,
          _subject: `Заявка с сайта «Домоцентр»: ${subject}`,
        }),
      });

      if (!response.ok) {
        // Пытаемся вытащить понятный текст ошибки из ответа Formspree.
        const data = (await response
          .json()
          .catch(() => null)) as { errors?: FormspreeError[] } | null;
        const first = data?.errors?.[0];
        const detail =
          typeof first === "string"
            ? first
            : first?.message;
        throw new Error(
          detail ?? "Не удалось отправить заявку. Попробуйте ещё раз.",
        );
      }

      bumpUsedToday();
      setStatus("success");
      setName("");
      setPhone("");
      setSubject(FORM_SUBJECT_OPTIONS[0]);
      setConsent(false);
    } catch (err) {
      setStatus("error");
      setError(
        err instanceof Error ? err.message : "Не удалось отправить заявку",
      );
    }
  }

  return (
    <section id="form" className="bg-forest text-white">
      <div className="mx-auto w-full max-w-[1200px] px-4 py-14 sm:px-6 md:py-[88px] lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-14">
          <div>
            <h2 className="text-3xl font-extrabold sm:text-4xl">
              Узнайте стоимость вашего дома за 1 день
            </h2>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-white/80">
              Оставьте заявку — за 1 день рассчитаем стоимость и вернёмся с
              предложением по вашему проекту.
            </p>
          </div>

          <div className="rounded-[12px] bg-white p-6 text-ink sm:p-8">
            {status === "success" ? (
              <div
                role="status"
                className="flex min-h-[320px] flex-col items-center justify-center text-center"
              >
                <p className="text-2xl font-extrabold text-forest">
                  Заявка отправлена
                </p>
                <p className="mt-3 text-base text-muted">
                  Спасибо! Мы свяжемся с вами в течение рабочего дня.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                {/* Honeypot: невидимое поле — люди его не заполняют, боты заполняют */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="lead-gotcha">Оставьте это поле пустым</label>
                  <input
                    id="lead-gotcha"
                    type="text"
                    name="_gotcha"
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                <div className="space-y-5">
                  <div>
                    <label
                      htmlFor="lead-name"
                      className="mb-2 block text-sm font-bold text-ink"
                    >
                      Имя
                    </label>
                    <input
                      id="lead-name"
                      type="text"
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Как к вам обращаться"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="lead-phone"
                      className="mb-2 block text-sm font-bold text-ink"
                    >
                      Телефон
                    </label>
                    <input
                      id="lead-phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => setPhone(formatPhone(e.target.value))}
                      placeholder="+7 (___) ___-__-__"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="lead-subject"
                      className="mb-2 block text-sm font-bold text-ink"
                    >
                      Что планируете построить
                    </label>
                    <select
                      id="lead-subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className={inputClass}
                    >
                      {FORM_SUBJECT_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {error && (
                  <p role="alert" className="mt-4 text-sm font-bold text-wood">
                    {error}
                  </p>
                )}

                <label className="mt-4 flex cursor-pointer items-start gap-2 text-xs leading-relaxed text-muted">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-0.5 h-4 w-4 shrink-0 accent-wood"
                  />
                  <span>
                    Нажимая кнопку, вы соглашаетесь на обработку персональных
                    данных.
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={isBusy}
                  className="mt-4 inline-flex h-12 min-h-[44px] w-full items-center justify-center rounded-[10px] bg-wood px-6 text-base font-bold text-white transition-colors hover:bg-wood/90 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isBusy ? "Отправка…" : "Получить расчёт"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

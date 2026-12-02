import { useEffect, useState } from "react";
import { Check, FileText } from "lucide-react";
import { useT } from "@/i18n/LanguageProvider";

/**
 * Animated, stylised SDM window for the home hero. It plays the headline's story on a loop:
 * an invoice is issued → the entry is written → the sales VAT journal fills in → the returns
 * are ready. Users who prefer reduced motion see the finished state without animation.
 */

const copy = {
  bg: {
    app: "СЧЕТОВОДСТВО",
    company: "Демо ООД",
    invoice: "Фактура",
    number: "№ 0000000124",
    client: "Клиент",
    clientName: "Клиент ЕООД",
    item: "Уеб дизайн",
    base: "Данъчна основа",
    vat: "ДДС 20%",
    total: "Сума за плащане",
    draft: "Чернова",
    issued: "Издадена",
    entry: "Статия",
    debit: "Дт",
    credit: "Кт",
    lines: [
      ["411", "Вземания от клиенти"],
      ["703", "Приходи от продажби на услуги"],
      ["4532", "Начислен ДДС за продажбите"],
    ],
    journal: "Дневник продажби",
    returns: "Декларации",
    returnItems: ["Справка-декларация по ЗДДС", "VIES декларация", "SAF-T файл"],
  },
  en: {
    app: "ACCOUNTING",
    company: "Demo Ltd",
    invoice: "Invoice",
    number: "No. 0000000124",
    client: "Client",
    clientName: "Client Ltd",
    item: "Web design",
    base: "Tax base",
    vat: "VAT 20%",
    total: "Amount due",
    draft: "Draft",
    issued: "Issued",
    entry: "Entry",
    debit: "Dr",
    credit: "Cr",
    lines: [
      ["411", "Receivables from customers"],
      ["703", "Revenue from services"],
      ["4532", "VAT charged on sales"],
    ],
    journal: "Sales VAT journal",
    returns: "Returns",
    returnItems: ["VAT return", "VIES declaration", "SAF-T file"],
  },
};

const amounts = { base: "1 200.00", vat: "240.00", total: "1 440.00" };
const entryAmounts = [amounts.total, amounts.base, amounts.vat];

const LAST_STEP = 4;
// How long each step stays on screen before the next one starts (ms).
const STEP_MS = [1400, 1500, 1600, 1500, 4200];

/** Fade/slide in once `on` becomes true; `delay` staggers siblings. */
const reveal = (on: boolean, delay = 0) => ({
  className: `transition-all duration-500 ease-out ${on ? "translate-y-0 opacity-100" : "translate-y-1.5 opacity-0"}`,
  style: { transitionDelay: on ? `${delay}ms` : "0ms" },
});

const HeroFlow = () => {
  const t = useT(copy);
  const [step, setStep] = useState(0);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (reduced) {
      setStep(LAST_STEP);
      return;
    }
    const id = window.setTimeout(() => setStep((s) => (s >= LAST_STEP ? 0 : s + 1)), STEP_MS[step]);
    return () => window.clearTimeout(id);
  }, [step, reduced]);

  const issued = step >= 1;

  return (
    <div aria-hidden="true" className="select-none rounded-lg bg-card/70 p-2 shadow-raised ring-1 ring-panel-border backdrop-blur-sm">
      <div className="overflow-hidden rounded-md border border-panel-border bg-card text-left">
        {/* Window bar */}
        <div className="flex items-center gap-2.5 border-b border-panel-border bg-panel px-3 py-2">
          <span className="font-display text-[13px] font-bold tracking-tight text-primary">
            SD<span className="text-brand">M</span>
          </span>
          <span className="text-[9px] uppercase tracking-[0.14em] text-muted-foreground">{t.app}</span>
          <span className="h-3 w-px bg-panel-border" />
          <span className="text-[10.5px] font-semibold text-primary">{t.company}</span>
          <span className="ml-auto flex gap-1">
            <span className="h-2 w-2 rounded-full bg-panel-border" />
            <span className="h-2 w-2 rounded-full bg-panel-border" />
            <span className="h-2 w-2 rounded-full bg-panel-border" />
          </span>
        </div>

        <div className="space-y-3 p-3 sm:p-4">
          {/* 1. Invoice */}
          <div className="rounded-md border border-panel-border bg-panel/60 p-3">
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-brand" />
              <span className="text-[12px] font-semibold text-primary">
                {t.invoice} <span className="font-normal text-muted-foreground">{t.number}</span>
              </span>
              <span
                className={`ml-auto rounded-[3px] px-2 py-0.5 text-[10px] font-semibold transition-colors duration-500 ${
                  issued ? "bg-green/15 text-green" : "bg-muted text-muted-foreground"
                }`}
              >
                {issued ? t.issued : t.draft}
              </span>
            </div>
            <div className="mt-2.5 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-[10.5px]">
              <span className="text-muted-foreground">{t.client}</span>
              <span className="text-foreground/85">{t.clientName}</span>
            </div>
            <div className="mt-2 flex items-center justify-between border-t border-panel-border pt-2 text-[10.5px]">
              <span className="text-foreground/85">{t.item}</span>
              <span className="tabular-nums text-foreground/85">{amounts.base}</span>
            </div>
            <div className="mt-1.5 space-y-0.5 text-right text-[10.5px] tabular-nums">
              <div className="text-muted-foreground">
                {t.base} <span className="ml-2 inline-block w-16 text-foreground/85">{amounts.base}</span>
              </div>
              <div className="text-muted-foreground">
                {t.vat} <span className="ml-2 inline-block w-16 text-foreground/85">{amounts.vat}</span>
              </div>
              <div className="font-semibold text-primary">
                {t.total} <span className="ml-2 inline-block w-16">{amounts.total}</span>
              </div>
            </div>
          </div>

          {/* 2. Entry */}
          <div className="rounded-md border border-panel-border p-3">
            <div className="mb-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">{t.entry}</div>
            <div className="space-y-1">
              {t.lines.map(([code, name], i) => {
                const r = reveal(step >= 2, i * 180);
                return (
                  <div key={code} className={`flex items-center gap-2 text-[10.5px] ${r.className}`} style={r.style}>
                    <span className="w-5 text-muted-foreground">{i === 0 ? t.debit : t.credit}</span>
                    <span className="inline-flex h-[18px] min-w-[34px] items-center justify-center rounded-[2px] bg-primary px-1 text-[10px] font-bold tabular-nums text-primary-foreground">
                      {code}
                    </span>
                    <span className="min-w-0 flex-1 truncate text-foreground/85">{name}</span>
                    <span className="tabular-nums text-foreground/85">{entryAmounts[i]}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {/* 3. Sales VAT journal */}
            <div className="rounded-md border border-panel-border p-3">
              <div className="mb-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">{t.journal}</div>
              <div className="space-y-1 text-[10px] tabular-nums">
                <div className="flex justify-between text-muted-foreground/70">
                  <span>0000000123</span>
                  <span>860.00</span>
                </div>
                {(() => {
                  const r = reveal(step >= 3);
                  return (
                    <div
                      className={`-mx-1 flex justify-between rounded-[3px] bg-brand-soft px-1 py-0.5 font-semibold text-primary ${r.className}`}
                      style={r.style}
                    >
                      <span>0000000124</span>
                      <span>{amounts.base}</span>
                    </div>
                  );
                })()}
              </div>
            </div>

            {/* 4. Returns */}
            <div className="rounded-md border border-panel-border p-3">
              <div className="mb-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">{t.returns}</div>
              <ul className="space-y-1">
                {t.returnItems.map((label, i) => {
                  const done = step >= 4;
                  return (
                    <li key={label} className="flex items-center gap-1.5 text-[10.5px] text-foreground/85">
                      <span
                        className={`inline-flex h-3.5 w-3.5 flex-shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                          done ? "border-green bg-green text-white" : "border-panel-border bg-card text-transparent"
                        }`}
                        style={{ transitionDelay: done ? `${i * 220}ms` : "0ms" }}
                      >
                        <Check className="h-2.5 w-2.5" strokeWidth={3} />
                      </span>
                      {label}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroFlow;

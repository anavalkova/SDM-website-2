import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import SectionHeading from "@/components/site/SectionHeading";
import ModuleCard from "@/components/site/ModuleCard";
import CtaBand from "@/components/site/CtaBand";
import HeroFlow from "@/components/site/HeroFlow";
import { useLang, useT } from "@/i18n/LanguageProvider";
import { getModules } from "@/content/modules";
import heroBg from "@/assets/hero-bg-light.jpg";
import { ListTree, Workflow, FileCheck2, SearchCheck, ShieldCheck, Cloud, Rocket, Building, Landmark } from "lucide-react";

const reasonIcons = [ListTree, Workflow, FileCheck2, SearchCheck, ShieldCheck, Cloud];
const audienceIcons = [Building, Rocket, Landmark];

const copy = {
  bg: {
    badge: "SAF-T · Сметкоплан по НСС · ДДС отчетност",
    titleA: "Въвеждате веднъж.",
    titleB: "Декларациите са готови.",
    lead: "Издавате фактурата в SDM или качвате покупката като PDF, а системата съставя статията, попълва дневниците за ДДС и изготвя справка-декларацията, VIES и месечния SAF-T файл. Облачно счетоводство по НСС, с отделна база данни за всеки клиент.",
    ctaPrimary: "Свържете се с нас",
    ctaSecondary: "Разгледайте функциите",
    flowTitle: "Как протича работата",
    flow: [
      ["Настройвате фирмата", "Създавате фискалната година и получавате готов сметкоплан по НСС, журнали и аналитичности. Остава само да ги прегледате и допълните."],
      ["Въвеждате документите", "Издавате фактури и въвеждате покупки, банкови и касови операции. Фактурите за покупка може да качите като PDF или снимка, а системата предлага статия за всеки документ."],
      ["Осчетоводявате", "Когато документът е готов, го осчетоводявате и той веднага се отразява в главната книга, справките и дневника за ДДС."],
      ["Подготвяте декларациите", "Справката-декларация по ЗДДС, VIES декларацията и месечният SAF-T файл се изготвят от въведените документи, без да пренабирате данни."],
    ],
    modulesTitle: "Какво включва системата",
    whyTitle: "С какво SDM улеснява работата",
    isoTitle: "Вашите данни са само ваши",
    isoDesc:
      "Всеки клиент на SDM получава отделна среда (тенант) със собствена база данни, предназначена само за него. Данните ви не стоят в обща база заедно с данните на други фирми.",
    isoPoints: [
      ["Пълно разделяне", "Данните на една фирма не се смесват с данните на друга. Проблем при друг клиент не може да засегне вашата база."],
      ["Само оторизиран достъп", "До базата имат достъп само потребителите, които сте оторизирали. С роли и права определяте кой какво вижда и прави."],
      ["Отделни резервни копия", "Вашата база се архивира самостоятелно и при нужда може да бъде възстановена, без това да засяга други клиенти."],
      ["Данни в ЕС", "Базата се съхранява в дата центрове в Европейския съюз, в съответствие с GDPR."],
    ],
    audienceTitle: "За кого е SDM",
    reasons: [
      {
        title: "Не започвате от нулата",
        desc: "При създаването на годината сметкопланът по НСС, журналите и системните аналитичности вече са налични. Контрагентите и началните салда можете да заредите от файл.",
      },
      {
        title: "Въвеждате веднъж",
        desc: "Издадената фактура се записва и като статия в главната книга, и като ред в дневника за продажбите. Не е нужно да я експортирате или да я въвеждате отново.",
      },
      {
        title: "Готови за SAF-T",
        desc: "Месечният SAF-T файл за НАП се изготвя от документите, които вече сте въвели. Когато задължението стигне до вашата фирма, няма да ви трябва отделна програма или ръчна подготовка.",
      },
      {
        title: "Всяка сума се проследява",
        desc: "От оборотната ведомост и хронологията стигате до документа, от който идва всяка сума. Осчетоводен документ не се изтрива, а се коригира, като се върне в чернова.",
      },
      {
        title: "Отделни фирми и права за достъп",
        desc: "Данните на всяка фирма и всяка година се пазят отделно. С роли и права определяте кой въвежда, кой осчетоводява и кой само преглежда.",
      },
      {
        title: "Без инсталация, с данни в ЕС",
        desc: "Работите в браузъра и не се грижите за инсталации и архиви. Данните се съхраняват в Европейския съюз, в съответствие с GDPR.",
      },
    ],
    audiences: [
      {
        title: "Малки и микро фирми",
        desc: "Издавате фактури, следите кой ви дължи и подготвяте ДДС отчетността на едно място. Сметкопланът по НСС е вграден, а ние ви помагаме с настройката.",
      },
      {
        title: "Растящи фирми",
        desc: "Когато документите, потребителите и банковите сметки се увеличат, продължавате в същата система. Повтарящите се операции записвате като шаблони, а с правата определяте кой какво прави.",
      },
      {
        title: "По-големи компании",
        desc: "За групи с няколко фирми и по-сложна отчетност. Всички фирми са в една система, с персонализиран сметкоплан и аналитичности, включително сметкоплан по МСФО.",
      },
    ],
  },
  en: {
    badge: "SAF-T · Local chart of accounts · VAT reporting",
    titleA: "Enter it once.",
    titleB: "Your returns are ready.",
    lead: "Issue the invoice in SDM or upload a purchase as a PDF, and the system writes the entry, fills in the VAT journals and prepares the VAT return, the VIES declaration and the monthly SAF-T file. Cloud accounting under the local standards, with a separate database for every customer.",
    ctaPrimary: "Contact us",
    ctaSecondary: "Explore the features",
    flowTitle: "How the work goes",
    flow: [
      ["Set up the company", "Create the financial year and you get a ready chart of accounts, journals and analytics. All that is left is to review and extend them."],
      ["Enter your documents", "Issue invoices and record purchases, bank and cash operations. Purchase invoices can be uploaded as a PDF or photo, and the system suggests an entry for every document."],
      ["Post", "When a document is ready, you post it and it shows up straight away in the general ledger, the reports and the VAT journal."],
      ["Prepare the returns", "The VAT return, the VIES declaration and the monthly SAF-T file are prepared from the documents you entered, with no retyping."],
    ],
    modulesTitle: "What the system covers",
    whyTitle: "How SDM makes the work easier",
    isoTitle: "Your data is yours alone",
    isoDesc:
      "Every SDM customer gets a separate environment (tenant) with its own database, dedicated to that customer only. Your data never sits in a shared database alongside other companies' data.",
    isoPoints: [
      ["Complete separation", "One company's data is never mixed with another's. A problem with another customer cannot affect your database."],
      ["Authorised access only", "Only the users you have authorised can access the database. Roles and permissions decide who sees and does what."],
      ["Separate backups", "Your database is backed up on its own and can be restored when needed, without affecting other customers."],
      ["Data in the EU", "The database is stored in data centers in the European Union, GDPR compliant."],
    ],
    audienceTitle: "Who SDM is for",
    reasons: [
      {
        title: "You don't start from zero",
        desc: "When the year is created, the chart of accounts, journals and system analytics are already there. Counterparties and opening balances load from a file.",
      },
      {
        title: "Enter it once",
        desc: "An issued invoice is recorded both as a general-ledger entry and as a line in the sales VAT journal. You don't export it or type it in again.",
      },
      {
        title: "Ready for SAF-T",
        desc: "The monthly SAF-T file for the NRA is produced from the documents you have already entered. When the requirement reaches your company, you won't need a separate program or manual preparation.",
      },
      {
        title: "Every amount can be traced",
        desc: "From the trial balance and the chronology you can get to the document behind every amount. A posted document is never deleted; you correct it by returning it to draft.",
      },
      {
        title: "Separate companies and access rights",
        desc: "Each company's and each year's data is kept separately. Roles and permissions decide who enters, who posts and who only views.",
      },
      {
        title: "No installation, data in the EU",
        desc: "You work in the browser and don't deal with installations or backups. Data is stored on European infrastructure, GDPR compliant.",
      },
    ],
    audiences: [
      {
        title: "Small and micro companies",
        desc: "Issue invoices, see who owes you and prepare your VAT reporting from one place. The chart of accounts is built in, and we help you set up.",
      },
      {
        title: "Growing companies",
        desc: "When documents, users and bank accounts grow, you carry on in the same system. Repeat operations become templates, and permissions decide who does what.",
      },
      {
        title: "Larger companies",
        desc: "For groups with several companies and more complex reporting. All your companies in one system, with a custom chart of accounts and analytics, including an IFRS chart of accounts.",
      },
    ],
  },
};

const Index = () => {
  const t = useT(copy);
  const { lang } = useLang();
  const modules = getModules(lang);

  return (
    <Layout>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-panel-border bg-background">
        <img
          src={heroBg}
          alt=""
          aria-hidden="true"
          width={1920}
          height={1088}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/40 via-background/55 to-background/75"
        />
        <div className="container relative grid items-center gap-12 py-16 lg:grid-cols-[1fr_minmax(0,500px)] lg:py-20">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-[3px] border border-brand/40 bg-card/80 px-3 py-1.5 text-[12px] text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" />
              {t.badge}
            </span>
            <h1 className="mt-5 font-display text-3xl leading-[1.14] text-primary lg:text-[2.75rem]">
              {t.titleA} <span className="text-brand">{t.titleB}</span>
            </h1>
            <p className="mt-4 text-[15px] leading-relaxed text-foreground/75">{t.lead}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild variant="default" size="lg">
                <Link to="/contact">{t.ctaPrimary}</Link>
              </Button>
              <Button asChild variant="heroOutline" size="lg">
                <Link to="/product">{t.ctaSecondary}</Link>
              </Button>
            </div>
          </div>
          <HeroFlow />
        </div>
      </section>

      {/* Why SDM */}
      <section className="py-20">
        <div className="container">
          <SectionHeading title={t.whyTitle} />
          <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {t.reasons.map(({ title, desc }, i) => {
              const Icon = reasonIcons[i];
              return (
                <div key={title} className="flex gap-4 border-t border-border pt-6">
                  <Icon className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand" />
                  <div>
                    <h3 className="mb-2 font-semibold">{title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Modules */}
      <section className="bg-section py-20">
        <div className="container">
          <SectionHeading title={t.modulesTitle} />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {modules.map((m) => (
              <ModuleCard key={m.title} icon={m.icon} title={m.title} value={m.value} />
            ))}
          </div>
        </div>
      </section>

      {/* From document to declaration */}
      <section className="py-20">
        <div className="container">
          <SectionHeading title={t.flowTitle} />
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {t.flow.map(([title, desc], i) => (
              <li key={title}>
                <span className="num-badge">{i + 1}</span>
                <h3 className="mt-4 font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Tenant isolation */}
      <section className="bg-primary-dark py-20">
        <div className="container grid gap-12 lg:grid-cols-[2fr_3fr]">
          <div>
            <h2 className="font-display text-3xl leading-tight text-primary-foreground">{t.isoTitle}</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-primary-foreground/75">{t.isoDesc}</p>
          </div>
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {t.isoPoints.map(([title, desc]) => (
              <div key={title} className="border-t border-primary-foreground/20 pt-5">
                <dt className="font-semibold text-primary-foreground">{title}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-primary-foreground/70">{desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Audiences */}
      <section className="bg-section py-20">
        <div className="container">
          <SectionHeading title={t.audienceTitle} />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {t.audiences.map(({ title, desc }, i) => {
              const Icon = audienceIcons[i];
              return (
                <div key={title} className="flex flex-col border-t-[3px] border-brand bg-card p-7 shadow-panel">
                  <Icon className="mb-4 h-6 w-6 text-brand" />
                  <h3 className="mb-3 text-lg font-semibold">{title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand />
    </Layout>
  );
};

export default Index;

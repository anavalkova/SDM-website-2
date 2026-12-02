import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Mail } from "lucide-react";
import { useT } from "@/i18n/LanguageProvider";

const CONTACT_EMAIL = "info@sdata.bg";

const copy = {
  bg: {
    heading: "Свържете се с нас",
    subheading: "Имате въпроси? Искате да заявите демо? Готови сме да помогнем.",
    writeTitle: "Пишете ни",
    writeText: "Изпратете ни имейл с вашия въпрос или заявка за демо и ще се свържем с вас.",
    writeButton: "Изпратете имейл",
    demoTitle: "Искате демо на платформата?",
    demoDescription: "Пишете ни и ще се свържем с вас, за да ви покажем системата и да отговорим на въпросите ви.",
    demoBadges: ["Без ангажимент"],
  },
  en: {
    heading: "Get in touch",
    subheading: "Have questions? Want to request a demo? We're ready to help.",
    writeTitle: "Write to us",
    writeText: "Send us an email with your question or demo request and we'll get back to you.",
    writeButton: "Send an email",
    demoTitle: "Want a platform demo?",
    demoDescription: "Write to us and we will get in touch to show you the system and answer your questions.",
    demoBadges: ["No commitment"],
  },
};

const Contact = () => {
  const t = useT(copy);

  return (
    <Layout>
      <section className="bg-primary-dark">
        <div className="container py-10 lg:py-12">
          <h1 className="font-display text-3xl leading-tight text-primary-foreground">{t.heading}</h1>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-primary-foreground/75">
            {t.subheading}
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container">
          <div className="panel mx-auto max-w-3xl p-3 shadow-panel">
            <div className="panel-inner grid gap-8 p-7 sm:p-9 md:grid-cols-2 md:gap-10">
              <div>
                <Mail className="mb-4 h-6 w-6 text-green" />
                <h2 className="mb-3 text-lg font-semibold">{t.writeTitle}</h2>
                <p className="mb-6 text-sm leading-relaxed text-muted-foreground">{t.writeText}</p>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="mb-6 block break-all font-display text-2xl text-primary hover:underline"
                >
                  {CONTACT_EMAIL}
                </a>
                <Button asChild size="lg">
                  <a href={`mailto:${CONTACT_EMAIL}`}>{t.writeButton}</a>
                </Button>
              </div>

              <div className="border-t border-border pt-8 md:border-l md:border-t-0 md:pl-10 md:pt-0">
                <h3 className="mb-3 font-semibold">{t.demoTitle}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{t.demoDescription}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {t.demoBadges.map((b) => (
                    <span
                      key={b}
                      className="rounded-[3px] border border-panel-border bg-panel px-2.5 py-1 text-[11px] font-medium text-primary"
                    >
                      {b}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;

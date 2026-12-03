import type { Metadata } from "next";
import Image from "next/image";
import { Mail } from "@/components/icons";
import { JsonLd } from "@/components/JsonLd";
import { Page, PageHero } from "@/components/ui";
import { careersCopy, openings } from "@/content/careers";
import { site } from "@/content/site";
import { resolveLang, type LangParams } from "@/i18n";
import { breadcrumbJsonLd, pageMetadata } from "@/seo";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const lang = await resolveLang(params);
  const { title, lead } = careersCopy[lang];
  return pageMetadata(lang, "/careers", title, lead);
}

export default async function CareersPage({ params }: LangParams) {
  const lang = await resolveLang(params);
  const text = careersCopy[lang];

  return (
    <Page>
      <JsonLd data={breadcrumbJsonLd(lang, [{ name: text.title, path: "/careers" }])} />
      <PageHero eyebrow={text.title} title={text.heading} lead={text.lead} />
      <section className="section pt-0!">
        <div className="wrap grid gap-8">
          {openings.length === 0 && <p className="lead text-muted">{text.empty}</p>}
          {openings.map(({ id, poster, copy }) => {
            const job = copy[lang];
            const email = `mailto:${site.careersEmail}?subject=${encodeURIComponent(`Application: ${copy.en.title}`)}`;
            const sections = [
              { title: text.responsibilities, items: job.responsibilities },
              { title: text.qualifications, items: job.qualifications },
              { title: text.benefits, items: job.benefits },
            ];

            return (
              <article key={id} id={id} aria-labelledby={`${id}-title`} className="card rounded-(--r-panel)! p-5 min-[640px]:p-8 min-[1024px]:p-10">
                <div className="grid items-start gap-x-12 gap-y-8 min-[900px]:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
                  <div>
                    <h2 id={`${id}-title`} className="display-2">{job.title}</h2>
                    <p className="mt-4 font-semibold text-muted">{job.location}</p>
                    <p className="mt-2 font-semibold text-accent">{job.commission}</p>
                    <p className="mt-5 max-w-[580px] text-[17px] leading-relaxed text-muted">{job.summary}</p>
                    <a href={email} className="btn btn-primary mt-6">
                      <Mail size={18} /> {text.apply}
                    </a>
                    <p className="mt-3 break-words text-muted">{text.application} <a href={email} className="link">{site.careersEmail}</a></p>
                  </div>
                  {poster && (
                    <a href={poster.src} aria-label={lang === "si" ? "රැකියා දැන්වීම විවෘත කරන්න" : "Open recruitment poster"} className="block max-w-[560px] self-start rounded-2xl">
                      <Image {...poster} alt="" sizes="(min-width: 1200px) 490px, (min-width: 900px) 40vw, (min-width: 640px) 560px, 90vw" className="h-auto w-full rounded-2xl" />
                    </a>
                  )}
                </div>

                <div className="mt-10 grid gap-8 border-t border-line pt-8 min-[1024px]:grid-cols-3">
                  {sections.map(({ title, items }) => (
                    <div key={title}>
                      <h3 className="title">{title}</h3>
                      <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted">
                        {items.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </Page>
  );
}

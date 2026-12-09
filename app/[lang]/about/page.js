import { dict } from '@/lib/i18n';

export async function generateMetadata({ params }) {
  const t = dict((await params).lang);
  return { title: t.about.title, description: t.about.metaDesc };
}

export default async function Page({ params }) {
  const a = dict((await params).lang).about;
  return (
    <div className="wrap page">
      <h1 className="page-title">{a.title}</h1>
      <div className="about">
        <div>
          <p className="lede">{a.lede}</p>
        </div>
        <div>
          {a.sections.map(([title, paras]) => (
            <section key={title}>
              <h2>{title}</h2>
              {paras.map((text) => <p key={text}>{text}</p>)}
            </section>
          ))}
          <section>
            <h2>{a.careTitle}</h2>
            <ul>{a.care.map((text) => <li key={text}>{text}</li>)}</ul>
          </section>
          <section>
            <h2>{a.preorderTitle}</h2>
            <p>{a.preorder}</p>
          </section>
        </div>
      </div>
    </div>
  );
}

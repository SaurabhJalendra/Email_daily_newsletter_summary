import Head from 'next/head';
import Link from 'next/link';

// The drawing frame shared by every page: numbered rulers, crumbs with the Daily / Weekly switch, title block.
const ruler = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => <span key={n}>{n}</span>);

export function Sheet({ title, crumb, heading, lede, block, children }) {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main className="sheet">
        <div className="ruler" aria-hidden="true">{ruler}</div>
        <div className="ruler bottom" aria-hidden="true">{ruler}</div>
        <header className="top">
          <div>
            <Crumbs here={crumb} />
            <h1>{heading}</h1>
            {lede ? <p className="lede">{lede}</p> : null}
          </div>
          {block}
        </header>
        {children}
      </main>
    </>
  );
}

/** "newsletter digest / daily · weekly": the current part is plain text, the other is a link. */
export function Crumbs({ here }) {
  const part = (key, href, label) =>
    here === key ? <b>{label}</b> : <Link href={href}>{label}</Link>;
  return (
    <nav className="crumbs" aria-label="Sections">
      newsletter digest / {part('daily', '/', 'daily')} · {part('weekly', '/weekly', 'weekly')}
      {here && here.startsWith('20') ? <> / {here}</> : null}
    </nav>
  );
}

export function Panel({ letter, title, caption, flush, children }) {
  return (
    <section className="panel">
      <div className="ph">
        <span className="pl">{letter}</span>
        <h2>{title}</h2>
        {caption ? <span className="pc">{caption}</span> : null}
      </div>
      <div className={flush ? 'pb flush' : 'pb'}>{children}</div>
    </section>
  );
}

export const letter = (n) => String.fromCharCode(65 + n);

import Link from 'next/link';
import { Sheet, Panel, letter } from '../../components/Sheet';

export default function Week({ week }) {
  const block = (
    <div className="titleblock">
      <div>
        <span className="k">dates</span>
        <span className="v">{week.from} to {week.to}</span>
      </div>
      <div>
        <span className="k">daily editions</span>
        <span className="v">{week.ingests ?? '-'}</span>
      </div>
      <div className="wide">
        <span className="k">other weeks</span>
        <span className="v weeknav">
          {week.prev ? <Link href={`/weekly/${week.prev}`}>← {week.prev}</Link> : <span className="dim">← none</span>}
          <Link href="/weekly">all weeks</Link>
          {week.next ? <Link href={`/weekly/${week.next}`}>{week.next} →</Link> : <span className="dim">none →</span>}
        </span>
      </div>
    </div>
  );

  return (
    <Sheet
      title={`Weekly Digest ${week.id} - AI Newsletter Digest`}
      crumb={week.id}
      heading={`Weekly Digest ${week.id}`}
      lede={week.lead}
      block={block}
    >
      {week.panels.map((p, i) => (
        <Panel key={i} letter={letter(i)} title={p.title}>
          {p.rows ? (
            <table className="kv">
              <tbody>
                {p.rows.map((r) => (
                  <tr key={r.k}><th>{r.k}</th><td className="md" dangerouslySetInnerHTML={{ __html: r.html }} /></tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="md" dangerouslySetInnerHTML={{ __html: p.html }} />
          )}
        </Panel>
      ))}
    </Sheet>
  );
}

export async function getStaticPaths() {
  const { listWeeks } = await import('../../lib/digests');
  return { paths: listWeeks().map((week) => ({ params: { week } })), fallback: 'blocking' };
}

export async function getStaticProps({ params }) {
  const { listWeeks, weekPage } = await import('../../lib/digests');
  if (!listWeeks().includes(params.week)) return { notFound: true, revalidate: 3600 };
  return { props: { week: weekPage(params.week) }, revalidate: 3600 };
}

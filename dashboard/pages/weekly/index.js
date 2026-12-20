import Link from 'next/link';
import { Sheet, Panel } from '../../components/Sheet';

export default function WeeklyIndex({ rows, missing }) {
  const latest = rows[0];
  const block = (
    <div className="titleblock">
      <div>
        <span className="k">weeks archived</span>
        <span className="v">{rows.length}</span>
      </div>
      <div>
        <span className="k">latest week</span>
        <span className="v">{latest ? latest.id : 'none'}</span>
      </div>
      <div className="wide">
        <span className="k">schedule</span>
        <span className="v">One digest each Sunday, from the week&apos;s daily editions</span>
      </div>
    </div>
  );

  return (
    <Sheet
      title="Weekly Digests - AI Newsletter Digest"
      crumb="weekly"
      heading="Weekly Digests"
      lede="One page per week: the top stories, the numbers and what to watch next"
      block={block}
    >
      <Panel letter="A" title="All weeks" caption="newest first" flush>
        {rows.length === 0 ? (
          <div className="pb empty"><p>No weekly digest has been written yet.</p></div>
        ) : (
          <div className="tw">
            <table className="list">
              <thead>
                <tr><th>Week</th><th>Dates</th><th className="num">Editions</th><th>Lead stories</th></tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.id}>
                    <td className="wk"><Link href={`/weekly/${r.id}`}>{r.id}</Link></td>
                    <td className="dt">{r.from} to {r.to}</td>
                    <td className="num">{r.ingests ?? '-'}</td>
                    <td>{r.lead}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Panel>

      {missing.length > 0 ? (
        <Panel letter="B" title="Weeks with no digest" caption="the weekly job did not write these">
          <p>{missing.join(', ')}. The daily editions for those weeks are still on the daily page.</p>
        </Panel>
      ) : null}
    </Sheet>
  );
}

export async function getStaticProps() {
  const { weekIndex } = await import('../../lib/digests');
  const { rows, missing } = weekIndex();
  return { props: { rows, missing }, revalidate: 3600 };
}

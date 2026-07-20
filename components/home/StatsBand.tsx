import { Stat } from "@/components/design-system";

type StatItem = {
  value: string;
  label: string;
  sub: string;
};

type StatsBandProps = {
  stats: StatItem[];
};

export function StatsBand({ stats }: StatsBandProps) {
  return (
    <section className="home-stats">
      <div className="home-section-inner">
        <p className="home-eyebrow">A decade of building, together</p>
        <h2 className="home-h2">Small window. Serious scale.</h2>
        <div className="home-stats-grid">
          {stats.map((stat) => (
            <div key={stat.label} className="home-stat">
              <Stat value={stat.value} label={stat.label} sub={stat.sub} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

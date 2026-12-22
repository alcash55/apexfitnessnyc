const TICKER_ITEMS = [
  '90-Day Transformation System',
  'Men 40+ Only',
  'Hormone-Optimized Nutrition',
  "NYC's #1 Senior Men's Program",
  '97% Completion Rate',
];

export default function TickerSection(): React.JSX.Element {
  return (
    <div id="ticker" className="ticker-wrap">
      <div className="ticker-track">
        {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
          <span key={i} className="ticker-item">
            <span className="ticker-dot" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

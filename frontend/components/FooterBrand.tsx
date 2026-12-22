import Link from 'next/link';

export default function FooterBrand(): React.JSX.Element {
  return (
    <div>
      <Link className="nav-logo" style={{ marginBottom: '1rem', display: 'inline-flex' }} href="/">
        APE<span style={{ color: 'var(--cream)' }}>X</span>
      </Link>
      <p
        style={{
          color: 'var(--muted)',
          fontSize: '0.85rem',
          lineHeight: 1.6,
          marginTop: '1rem',
        }}
      >
        In-person coaching in New York City, online coaching nationwide. Built for men 40 and up.
      </p>
    </div>
  );
}

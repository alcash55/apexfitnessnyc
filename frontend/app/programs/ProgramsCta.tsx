import Link from 'next/link';

export default function ProgramsCta(): React.JSX.Element {
  return (
    <>
      <div
        style={{
          textAlign: 'center',
          marginTop: '4rem',
          display: 'flex',
          gap: '1rem',
          justifyContent: 'center',
          flexWrap: 'wrap',
        }}
      >
        <Link className="btn-gold" href="/contact">
          Get Started
        </Link>
        <Link className="btn-outline" href="/login">
          Member Login
        </Link>
      </div>

      <p
        style={{
          textAlign: 'center',
          marginTop: '2rem',
          color: 'var(--muted)',
          fontSize: '0.78rem',
          lineHeight: 1.7,
          maxWidth: 640,
          marginLeft: 'auto',
          marginRight: 'auto',
        }}
      >
        APEX provides fitness and general nutrition coaching. It is not medical care and does not
        replace advice from your physician. Consult your doctor before beginning any exercise or
        nutrition program, particularly if you have a heart condition, high blood pressure,
        diabetes, an injury, or take prescription medication.
      </p>
    </>
  );
}

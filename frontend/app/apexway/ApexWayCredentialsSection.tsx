import ApexWayCredentialGrid from '@/app/apexway/ApexWayCredentialGrid';

export default function ApexWayCredentialsSection(): React.JSX.Element {
  return (
    <section className="section">
      <div className="section-inner">
        <div className="section-label">Credentials</div>
        <h2 id="credentials" className="section-h2">
          The Expertise Behind
          <br />
          The System.
        </h2>
        <p className="section-sub" style={{ marginBottom: '4rem' }}>
          APEX is not built on gym hustle mythology. It&apos;s built on accredited science, clinical
          research, and over a decade of measured outcomes with real men.
        </p>
        <ApexWayCredentialGrid />
      </div>
    </section>
  );
}

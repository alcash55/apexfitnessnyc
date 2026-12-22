import type { Dispatch, SetStateAction } from 'react';
import FaqAccordion from '@/app/home/FaqAccordion';

export default function FaqSection({
  openFaq,
  setOpenFaq,
}: {
  openFaq: number | null;
  setOpenFaq: Dispatch<SetStateAction<number | null>>;
}): React.JSX.Element {
  return (
    <section className="section">
      <div className="section-inner" style={{ maxWidth: 800 }}>
        <div className="section-label">Objections Overruled</div>
        <h2 id="faq" className="section-h2" style={{ marginBottom: '3rem' }}>
          Why APEX?
        </h2>
        <FaqAccordion openFaq={openFaq} setOpenFaq={setOpenFaq} />
      </div>
    </section>
  );
}

import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion';
import { Minus, Plus } from 'lucide-react';
import type { CSSProperties, Dispatch, SetStateAction } from 'react';

const FAQS = [
  {
    q: "I haven't trained in years. Am I too old or injury-prone for this?",
    a: 'Standard fitness programs are designed for 20-somethings and will destroy your joints. APEX is strictly engineered for the biomechanics of men 40+. We prioritize joint-sparing movements (like trap bar deadlifts instead of conventional) and eccentric control to build armor around your joints.',
  },
  {
    q: 'How is this different from hiring a personal trainer?',
    a: 'Most personal trainers lack formal knowledge of age-related hormonal decline. APEX is built on clinical research specific to men 40+ and costs a fraction of in-person training.',
  },
  {
    q: 'What if I travel frequently or miss days?',
    a: 'Every program includes travel-friendly alternatives and built-in flexibility windows. Missing a day has zero impact on your 90-day outcome. The program is periodized to absorb life.',
  },
  {
    q: "I'm already in decent shape. Is this still for me?",
    a: 'APEX is built for optimization, not just recovery. Members who enter already active routinely report the biggest gains, because for the first time their programming actually matches their physiology.',
  },
];

const TRIGGER_STYLE: CSSProperties = {
  width: '100%',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '1.5rem 0',
  background: 'transparent',
  border: 'none',
  textAlign: 'left',
  color: 'var(--cream)',
  fontFamily: 'var(--font-condensed)',
  fontWeight: 700,
  fontSize: '1.05rem',
  letterSpacing: '0.04em',
  cursor: 'pointer',
};

function FaqItem({
  faq,
  index,
  isOpen,
}: {
  faq: (typeof FAQS)[number];
  index: number;
  isOpen: boolean;
}): React.JSX.Element {
  return (
    <AccordionItem
      unstyled
      value={String(index)}

      style={{ borderBottom: '1px solid var(--border)' }}
    >
      <AccordionTrigger unstyled style={TRIGGER_STYLE}>
        {faq.q}
        <span
          style={{
            color: 'var(--gold)',
            fontSize: '1.4rem',
            lineHeight: 1,
            flexShrink: 0,
            marginLeft: '1rem',
          }}
        >
          {isOpen ? <Minus size={22} aria-hidden="true" /> : <Plus size={22} aria-hidden="true" />}
        </span>
      </AccordionTrigger>
      <AccordionContent unstyled>
        <p
          style={{
            color: 'var(--muted)',
            lineHeight: 1.7,
            paddingBottom: '1.5rem',
            fontSize: '0.95rem',
          }}
        >
          {faq.a}
        </p>
      </AccordionContent>
    </AccordionItem>
  );
}

export default function FaqAccordion({
  openFaq,
  setOpenFaq,
}: {
  openFaq: number | null;
  setOpenFaq: Dispatch<SetStateAction<number | null>>;
}): React.JSX.Element {
  return (
    <Accordion
      type="single"
      collapsible
      value={openFaq === null ? '' : String(openFaq)}
      onValueChange={(value) => setOpenFaq(value === '' ? null : Number(value))}
    >
      {FAQS.map((faq, i) => (
        <FaqItem key={i} faq={faq} index={i} isOpen={openFaq === i} />
      ))}
    </Accordion>
  );
}

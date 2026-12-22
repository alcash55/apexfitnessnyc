import { sectionHeading } from '@/components/legalStyles';

export default function TermsHealthNotice(): React.JSX.Element {
  return (
    <>
      <h3 id="health-notice" style={sectionHeading}>
        1. Health and Safety Notice
      </h3>
      <p>
        <strong style={{ color: 'var(--cream)' }}>
          APEX Fitness provides fitness coaching, not medical care.
        </strong>{' '}
        We are not physicians, dietitians, physical therapists, or licensed healthcare providers,
        and nothing we provide is medical advice, diagnosis, or treatment. Our coaches do not
        prescribe, recommend, or manage medication, hormone therapy, or supplements as medical
        treatment.
      </p>
      <p>
        You should consult a physician before beginning any exercise or nutrition program. This
        matters especially if you are over 40, have been sedentary, or have or suspect any of the
        following: heart disease, high blood pressure, diabetes, a metabolic or endocrine condition,
        joint or musculoskeletal injury, a respiratory condition, or you are taking prescription
        medication.
      </p>
      <p>
        <strong style={{ color: 'var(--cream)' }}>
          Stop exercising and seek immediate medical attention
        </strong>{' '}
        if you experience chest pain or pressure, pain radiating into the arm or jaw, severe
        shortness of breath, dizziness, fainting, or an irregular heartbeat.
      </p>
      <p>
        You participate voluntarily and assume the inherent risks of physical training, including
        the risk of injury. You agree to disclose relevant medical conditions to your coach and to
        keep that information current.
      </p>

      <h3 id="no-guarantee" style={sectionHeading}>
        2. Results and Claims
      </h3>
      <p>
        Individual results vary and depend on factors outside our control, including your genetics,
        starting condition, medical history, adherence, sleep, and stress. Testimonials and examples
        shown on this site reflect individual experiences and are not a promise that you will
        achieve the same outcome.
      </p>
    </>
  );
}

import FooterBrand from './FooterBrand';
import FooterLinkColumns from './FooterLinkColumns';
import FooterLegalBar from './FooterLegalBar';

export default function Footer(): React.JSX.Element {
  return (
    <footer id="footer" className="bg-black [border-top:1px_solid_var(--border)] p-[5rem_5vw_2rem]">
      <div className="max-w-content my-0 mx-auto grid grid-cols-[repeat(4,_1fr)] gap-16 mb-16 tablet-down:grid-cols-[1fr_1fr] tablet-down:gap-10 mobile-down:grid-cols-[1fr] mobile-down:gap-8">
        <FooterBrand />

        <FooterLinkColumns />
      </div>

      <FooterLegalBar />
    </footer>
  );
}

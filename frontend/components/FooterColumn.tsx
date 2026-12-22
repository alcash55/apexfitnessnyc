interface FooterColumnProps {
  heading: string;
  children: React.ReactNode;
}

export default function FooterColumn({ heading, children }: FooterColumnProps): React.JSX.Element {
  return (
    <div>
      <h4 className="font-condensed tracking-button uppercase text-gold mb-6 text-[0.82rem]">
        {heading}
      </h4>
      <ul className="list-none flex flex-col gap-3 text-[0.88rem] [color:rgba(240,_235,_224,_0.55)] [&_a]:[transition:color_0.2s] [&_a]:[background:none] [&_a]:[border:none] [&_a]:[color:inherit] [&_a]:[font-size:inherit] [&_a]:p-0 [&_a]:text-left [&_button]:[transition:color_0.2s] [&_button]:[background:none] [&_button]:[border:none] [&_button]:[color:inherit] [&_button]:[font-size:inherit] [&_button]:p-0 [&_button]:text-left [&_a:hover]:text-cream [&_button:hover]:text-cream">
        {children}
      </ul>
    </div>
  );
}

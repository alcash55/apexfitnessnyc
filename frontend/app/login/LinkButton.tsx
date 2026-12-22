import { Button } from '@/components/ui/button';

interface LinkButtonProps {
  onClick: () => void;
  children: string;
}

export default function LinkButton({ onClick, children }: LinkButtonProps): React.JSX.Element {
  return (
    <Button
      variant="unstyled"
      type="button"
      className="[align-self:flex-start] font-condensed text-[0.85rem] tracking-[0.05em] text-muted [background:none] [border:none] p-0 cursor-pointer [transition:color_0.2s] [&:hover]:text-gold"
      onClick={(event) => {
        event.preventDefault();
        onClick();
      }}
    >
      {children}
    </Button>
  );
}

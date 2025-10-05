import ButtonWithLink from '@/components/ButtonWithLink';
import { cn } from '@/utils/className';
import { cardoSans } from '@/utils/fonts';

export default function Home() {
  return (
    <div className={cn(cardoSans.className, 'flex h-full w-full items-center justify-center')}>
      <div className="flex flex-col items-center justify-center gap-3">
        <ButtonWithLink href="/weapons" fullWidth>
          Weapons
        </ButtonWithLink>
        <ButtonWithLink href="/armours" fullWidth>
          Armours
        </ButtonWithLink>
        <ButtonWithLink href="/equipment" fullWidth>
          Equipment
        </ButtonWithLink>
        <ButtonWithLink href="/spells" fullWidth>
          Spells
        </ButtonWithLink>
      </div>
    </div>
  );
}

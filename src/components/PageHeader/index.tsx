import ButtonWithLink from '@/components/ButtonWithLink';

interface Props {
  title: string;
}

export default function PageHeader({ title }: Props) {
  return (
    <div className="grid h-auto w-full grid-cols-[auto_1fr_60px] items-center justify-center">
      <ButtonWithLink className="justify-self-center px-2.5 py-0.5" href="/">
        back
      </ButtonWithLink>
      <h1 className="text-header text-center text-2xl">{title}</h1>
    </div>
  );
}

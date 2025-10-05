import { startCase } from 'lodash';

interface Props {
  label?: string;
  count: number;
}

export default function ListHeader({ label, count }: Props) {
  return (
    <div className="col-span-full py-1">
      {label ? startCase(label) : 'All'} <span className="text-description">({count})</span>
    </div>
  );
}

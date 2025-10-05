import type { Location } from '@/types/Item';

interface Props {
  location?: Location;
}

export default function LocationArea({ location }: Props) {
  if (!location) {
    return null;
  }

  return (
    <div className="flex flex-col">
      {location.act && (
        <div className="text-header">
          Act {location.act}
          <span className="text-description italic"> - </span>
          {location.area && <span className="text-description text-sm italic">{location.area}. </span>}
          {location.location && <span className="text-description text-sm italic">{location.location}</span>}
        </div>
      )}
    </div>
  );
}

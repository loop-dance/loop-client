import { GENRE_LABEL } from '@/domains/class/constants/genre';
import type { Genre } from '@/domains/class/types/genre';

interface GenreChipProps {
  genre: Genre;
}

const GenreChip = ({ genre }: GenreChipProps) => {
  return (
    <span className="inline-flex shrink-0 rounded-full bg-default px-2 py-0.5 text-b2-medium whitespace-nowrap text-secondary">
      {GENRE_LABEL[genre]}
    </span>
  );
};

export default GenreChip;

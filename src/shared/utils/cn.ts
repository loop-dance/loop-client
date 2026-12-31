import type { ClassValue } from 'clsx';
import clsx from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        'h1',
        'h2',
        'h3',
        't1',
        't2',
        'b1-regular',
        'b2-bold',
        'b2-medium',
        'b2-regular',
        'c1-medium',
        'c1',
      ],
      radius: ['sm-md'],
    },
  },
});

export const cn = (...inputs: ClassValue[]) => {
  return twMerge(clsx(inputs));
};

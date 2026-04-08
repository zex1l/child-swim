import { cn } from '../lib/utils';

interface Props {
  children: React.ReactNode;
  className?: string;
}

export const Tag = ({ children, className }: Props) => {
  return (
    <div
      className={cn(
        'py-2 px-4 bg-light-blue text-dark-teal rounded-[40px] flex items-center gap-2 w-fit',
        className,
      )}
    >
      {children}
    </div>
  );
};

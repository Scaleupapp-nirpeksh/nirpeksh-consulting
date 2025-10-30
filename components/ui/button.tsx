import { ButtonHTMLAttributes, forwardRef } from 'react';import { clsx } from 'clsx';
type Props=ButtonHTMLAttributes<HTMLButtonElement>&{variant?:'primary'|'ghost'|'secondary'};
export const Button=forwardRef<HTMLButtonElement,Props>(function Button({className,variant='primary',...props},ref){
  const base='inline-flex items-center justify-center whitespace-nowrap btn-pill transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-white dark:ring-offset-gray-900';
  const styles=variant==='ghost'?'bg-transparent text-brand-700 dark:text-brand-100 hover:bg-brand-100/40 dark:hover:bg-gray-800':variant==='secondary'?'bg-white text-gray-900 border border-gray-200 hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-100 dark:border-gray-700':'bg-brand-700 text-white hover:bg-brand-800';
  return <button ref={ref} className={clsx(base, styles, className)} {...props}/>;
});

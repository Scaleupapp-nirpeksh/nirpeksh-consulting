import { HTMLAttributes } from 'react';import { clsx } from 'clsx';
export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) { return <div className={clsx('card shadow-xl-soft', className)} {...props} /> }
export function CardContent({ className, ...props }: HTMLAttributes<HTMLDivElement>) { return <div className={clsx('p-6 md:p-8', className)} {...props} /> }

import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

export default function Card({ children, className = '', onClick }: CardProps) {
  return (
    <div 
      className={`rounded-3xl bg-gray-50 border border-gray-200 p-4 sm:p-6 ${className}`}
      
      onClick={onClick}
    >
      {children}
    </div>
  );
}
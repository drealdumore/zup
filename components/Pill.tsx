interface PillProps {
  children: React.ReactNode;
  color?: 'blue' | 'green' | 'red' | 'yellow' | 'purple' | 'black';
}

const colorVariants = {
  blue: 'bg-blue-50 text-blue-700 border-blue-100',
  green: 'bg-green-50 text-green-700 border-green-100',
  red: 'bg-red-50 text-red-700 border-red-100',
  yellow: 'bg-yellow-50 text-yellow-700 border-yellow-100',
  purple: 'bg-purple-50 text-purple-700 border-purple-100',
  black: 'bg-neutral-900 text-white border-neutral-700 shadow-sm',
};

export default function Pill({ children, color = 'blue' }: PillProps) {
  return (
    <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold border font-dm-sans ${colorVariants[color]}`}>
      {children}
    </div>
  );
}
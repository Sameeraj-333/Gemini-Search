import { motion } from 'framer-motion';
import { Element, CATEGORY_COLORS } from '@/lib/elements';
import { cn } from '@/lib/utils';

interface ElementCardProps {
  element: Element;
  selected?: boolean;
  onClick?: () => void;
}

export function ElementCard({ element, selected = false, onClick }: ElementCardProps) {
  const categoryColor = CATEGORY_COLORS[element.category];

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.95 }}
      transition={{ duration: 0.2 }}
      onClick={onClick}
      className={cn(
        'relative w-full aspect-square rounded-lg border-2 transition-all',
        'bg-card text-card-foreground shadow-sm hover:shadow-md',
        'focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
        selected && 'ring-2 ring-primary ring-offset-2'
      )}
      aria-label={`${element.name}, atomic number ${element.atomicNumber}, ${element.symbol}`}
      role="button"
      tabIndex={0}
    >
      <div className={cn("absolute top-0 left-0 right-0 h-1 rounded-t-md", categoryColor)} />
      
      <div className="flex flex-col items-center justify-center h-full p-1 sm:p-2">
        <div className="text-[0.5rem] sm:text-xs text-muted-foreground font-medium">
          {element.atomicNumber}
        </div>
        
        <div className="text-lg sm:text-2xl md:text-3xl font-bold my-0.5 sm:my-1">
          {element.symbol}
        </div>
        
        <div className="text-[0.45rem] sm:text-xs text-muted-foreground truncate w-full text-center px-1">
          {element.name}
        </div>
        
        <div className="text-[0.4rem] sm:text-[0.6rem] text-muted-foreground mt-0.5">
          {element.atomicMass.toFixed(2)}
        </div>
      </div>
    </motion.button>
  );
}

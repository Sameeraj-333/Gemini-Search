import { motion, AnimatePresence } from 'framer-motion';
import { Element, CATEGORY_COLORS, CATEGORY_LABELS } from '@/lib/elements';
import { ElementCard } from './ElementCard';
import { Beaker } from 'lucide-react';

interface PeriodicGridProps {
  elements: Element[];
  onElementClick?: (element: Element) => void;
  selectedElement?: Element | null;
}

export function PeriodicGrid({ elements, onElementClick, selectedElement }: PeriodicGridProps) {
  const gridElements = createGridLayout(elements);

  if (elements.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Beaker className="w-16 h-16 mx-auto mb-4 text-muted-foreground" strokeWidth={1.5} />
          <h3 className="text-xl font-semibold mb-2">No elements found</h3>
          <p className="text-muted-foreground max-w-md">
            Try adjusting your filters to see more elements in the periodic table.
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="overflow-x-auto pb-4 snap-x snap-mandatory">
        <div className="inline-grid gap-1 sm:gap-2 min-w-max" style={{
          gridTemplateColumns: 'repeat(18, minmax(40px, 60px))',
          gridTemplateRows: 'repeat(10, minmax(40px, 60px))',
        }}>
          <AnimatePresence mode="popLayout">
            {gridElements.map((item, index) => (
              item.type === 'element' ? (
                <motion.div
                  key={item.element.atomicNumber}
                  style={{
                    gridColumn: item.element.group || undefined,
                    gridRow: item.element.period,
                  }}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2, delay: index * 0.01 }}
                >
                  <ElementCard
                    element={item.element}
                    selected={selectedElement?.atomicNumber === item.element.atomicNumber}
                    onClick={() => onElementClick?.(item.element)}
                  />
                </motion.div>
              ) : item.type === 'lanthanide-marker' ? (
                <div
                  key="lanthanide-marker"
                  style={{ gridColumn: 3, gridRow: 6 }}
                  className="flex items-center justify-center text-xs text-muted-foreground"
                >
                  57-71
                </div>
              ) : item.type === 'actinide-marker' ? (
                <div
                  key="actinide-marker"
                  style={{ gridColumn: 3, gridRow: 7 }}
                  className="flex items-center justify-center text-xs text-muted-foreground"
                >
                  89-103
                </div>
              ) : null
            ))}
          </AnimatePresence>
          
          {/* Lanthanides row */}
          <AnimatePresence mode="popLayout">
            {elements
              .filter((el) => el.atomicNumber >= 57 && el.atomicNumber <= 71)
              .map((element, index) => (
                <motion.div
                  key={element.atomicNumber}
                  style={{
                    gridColumn: element.atomicNumber - 54,
                    gridRow: 9,
                  }}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2, delay: index * 0.01 }}
                >
                  <ElementCard
                    element={element}
                    selected={selectedElement?.atomicNumber === element.atomicNumber}
                    onClick={() => onElementClick?.(element)}
                  />
                </motion.div>
              ))}
          </AnimatePresence>
          
          {/* Actinides row */}
          <AnimatePresence mode="popLayout">
            {elements
              .filter((el) => el.atomicNumber >= 89 && el.atomicNumber <= 103)
              .map((element, index) => (
                <motion.div
                  key={element.atomicNumber}
                  style={{
                    gridColumn: element.atomicNumber - 86,
                    gridRow: 10,
                  }}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2, delay: index * 0.01 }}
                >
                  <ElementCard
                    element={element}
                    selected={selectedElement?.atomicNumber === element.atomicNumber}
                    onClick={() => onElementClick?.(element)}
                  />
                </motion.div>
              ))}
          </AnimatePresence>
        </div>
      </div>
      
      <CategoryLegend />
    </div>
  );
}

function CategoryLegend() {
  const categories = Object.entries(CATEGORY_LABELS) as [keyof typeof CATEGORY_COLORS, string][];
  
  return (
    <div className="flex flex-wrap gap-3 justify-center items-center px-4">
      {categories.map(([key, label]) => (
        <div key={key} className="flex items-center gap-2">
          <div className={`w-4 h-4 rounded ${CATEGORY_COLORS[key]}`} />
          <span className="text-xs text-muted-foreground">{label}</span>
        </div>
      ))}
    </div>
  );
}

type GridItem = 
  | { type: 'element'; element: Element }
  | { type: 'lanthanide-marker' }
  | { type: 'actinide-marker' };

function createGridLayout(elements: Element[]): GridItem[] {
  const items: GridItem[] = [];
  
  const mainElements = elements.filter(
    (el) => !(el.atomicNumber >= 57 && el.atomicNumber <= 71) &&
            !(el.atomicNumber >= 89 && el.atomicNumber <= 103)
  );
  
  mainElements.forEach((element) => {
    items.push({ type: 'element', element });
  });
  
  if (elements.some((el) => el.atomicNumber >= 57 && el.atomicNumber <= 71)) {
    items.push({ type: 'lanthanide-marker' });
  }
  
  if (elements.some((el) => el.atomicNumber >= 89 && el.atomicNumber <= 103)) {
    items.push({ type: 'actinide-marker' });
  }
  
  return items;
}

import { motion } from 'framer-motion';
import { X, RotateCcw } from 'lucide-react';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Slider } from './ui/slider';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { Separator } from './ui/separator';
import { CATEGORY_COLORS, CATEGORY_LABELS, ElementCategory, ElementState, ElectronBlock } from '@/lib/elements';
import { PeriodicFilters } from '@/hooks/use-periodic-filters';
import { cn } from '@/lib/utils';

interface FilterPanelProps {
  filters: PeriodicFilters;
  onToggleCategory: (category: ElementCategory) => void;
  onSetMassRange: (range: [number, number]) => void;
  onSetDensityRange: (range: [number, number]) => void;
  onToggleReactivity: (level: 'low' | 'medium' | 'high' | 'noble') => void;
  onToggleState: (state: ElementState) => void;
  onToggleBlock: (block: ElectronBlock) => void;
  onReset: () => void;
  hasActiveFilters: boolean;
  maxMass: number;
  maxDensity: number;
  onClose?: () => void;
}

export function FilterPanel({
  filters,
  onToggleCategory,
  onSetMassRange,
  onSetDensityRange,
  onToggleReactivity,
  onToggleState,
  onToggleBlock,
  onReset,
  hasActiveFilters,
  maxMass,
  maxDensity,
  onClose,
}: FilterPanelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
      className="h-full flex flex-col"
    >
      <div className="flex items-center justify-between p-4 border-b">
        <h2 className="text-lg font-semibold">Filters</h2>
        <div className="flex items-center gap-2">
          {hasActiveFilters && (
            <Button variant="ghost" size="sm" onClick={onReset}>
              <RotateCcw className="h-4 w-4 mr-2" />
              Reset
            </Button>
          )}
          {onClose && (
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-4 space-y-6">
          <Accordion type="multiple" defaultValue={['category', 'mass', 'state']} className="w-full">
            <AccordionItem value="category">
              <AccordionTrigger>Category</AccordionTrigger>
              <AccordionContent>
                <div className="space-y-2">
                  {Object.entries(CATEGORY_LABELS).map(([key, label]) => {
                    const category = key as ElementCategory;
                    const isSelected = filters.categories.includes(category);
                    return (
                      <button
                        key={key}
                        onClick={() => onToggleCategory(category)}
                        className={cn(
                          'w-full flex items-center gap-3 p-2 rounded-md transition-colors',
                          'hover:bg-accent',
                          isSelected && 'bg-accent'
                        )}
                      >
                        <div className={`w-4 h-4 rounded ${CATEGORY_COLORS[category]}`} />
                        <span className="text-sm flex-1 text-left">{label}</span>
                        {isSelected && (
                          <Badge variant="secondary" className="h-5 px-1.5 text-xs">
                            ✓
                          </Badge>
                        )}
                      </button>
                    );
                  })}
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="mass">
              <AccordionTrigger>Atomic Mass</AccordionTrigger>
              <AccordionContent>
                <div className="space-y-4">
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>{filters.massRange[0].toFixed(0)}</span>
                    <span>{filters.massRange[1].toFixed(0)}</span>
                  </div>
                  <Slider
                    value={filters.massRange}
                    onValueChange={(value) => onSetMassRange(value as [number, number])}
                    min={0}
                    max={maxMass}
                    step={1}
                    className="w-full"
                  />
                  <div className="h-2 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-30" />
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="density">
              <AccordionTrigger>Density (g/cm³)</AccordionTrigger>
              <AccordionContent>
                <div className="space-y-4">
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>{filters.densityRange[0].toFixed(1)}</span>
                    <span>{filters.densityRange[1].toFixed(1)}</span>
                  </div>
                  <Slider
                    value={filters.densityRange}
                    onValueChange={(value) => onSetDensityRange(value as [number, number])}
                    min={0}
                    max={maxDensity}
                    step={0.1}
                    className="w-full"
                  />
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="reactivity">
              <AccordionTrigger>Reactivity</AccordionTrigger>
              <AccordionContent>
                <div className="grid grid-cols-2 gap-2">
                  {(['low', 'medium', 'high', 'noble'] as const).map((level) => {
                    const isSelected = filters.reactivity.includes(level);
                    return (
                      <Button
                        key={level}
                        variant={isSelected ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => onToggleReactivity(level)}
                        className="capitalize"
                      >
                        {level}
                      </Button>
                    );
                  })}
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="state">
              <AccordionTrigger>State of Matter</AccordionTrigger>
              <AccordionContent>
                <div className="grid grid-cols-2 gap-2">
                  {(['solid', 'liquid', 'gas', 'unknown'] as ElementState[]).map((state) => {
                    const isSelected = filters.states.includes(state);
                    return (
                      <Button
                        key={state}
                        variant={isSelected ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => onToggleState(state)}
                        className="capitalize"
                      >
                        {state}
                      </Button>
                    );
                  })}
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="block">
              <AccordionTrigger>Electron Block</AccordionTrigger>
              <AccordionContent>
                <div className="grid grid-cols-4 gap-2">
                  {(['s', 'p', 'd', 'f'] as ElectronBlock[]).map((block) => {
                    const isSelected = filters.blocks.includes(block);
                    return (
                      <Button
                        key={block}
                        variant={isSelected ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => onToggleBlock(block)}
                        className="uppercase font-mono"
                      >
                        {block}
                      </Button>
                    );
                  })}
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </ScrollArea>
    </motion.div>
  );
}

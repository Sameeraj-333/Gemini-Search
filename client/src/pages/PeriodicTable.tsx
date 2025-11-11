import { useState } from 'react';
import { motion } from 'framer-motion';
import { Filter, Atom } from 'lucide-react';
import { ThemeToggle } from '@/components/ThemeToggle';
import { PeriodicGrid } from '@/components/PeriodicGrid';
import { PeriodicSearchBar } from '@/components/PeriodicSearchBar';
import { FilterPanel } from '@/components/FilterPanel';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent } from '@/components/ui/sheet';
import { Drawer, DrawerContent } from '@/components/ui/drawer';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { usePeriodicFilters } from '@/hooks/use-periodic-filters';
import { useIsMobile } from '@/hooks/use-mobile';
import { Element } from '@/lib/elements';

export function PeriodicTable() {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedElement, setSelectedElement] = useState<Element | null>(null);
  const [isLoading] = useState(false);
  const isMobile = useIsMobile();

  const {
    filters,
    filteredElements,
    updateSearch,
    toggleCategory,
    setMassRange,
    setDensityRange,
    toggleReactivity,
    toggleState,
    toggleBlock,
    resetFilters,
    hasActiveFilters,
    maxMass,
    maxDensity,
  } = usePeriodicFilters();

  const handleElementClick = (element: Element) => {
    setSelectedElement(selectedElement?.atomicNumber === element.atomicNumber ? null : element);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-2">
            <Atom className="h-6 w-6 text-primary" />
            <h1 className="text-xl font-bold">Periodic Table</h1>
          </div>

          <div className="flex-1 max-w-md mx-auto">
            <PeriodicSearchBar
              value={filters.search}
              onChange={updateSearch}
            />
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsFilterOpen(true)}
              className="relative"
            >
              <Filter className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">Filters</span>
              {hasActiveFilters && (
                <Badge 
                  variant="destructive" 
                  className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs"
                >
                  !
                </Badge>
              )}
            </Button>
            
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container py-6 px-4 sm:px-6">
        <div className="flex gap-6">
          {/* Desktop Filter Panel */}
          {!isMobile && (
            <aside className="hidden lg:block w-80 shrink-0">
              <div className="sticky top-24 rounded-lg border bg-card">
                <FilterPanel
                  filters={filters}
                  onToggleCategory={toggleCategory}
                  onSetMassRange={setMassRange}
                  onSetDensityRange={setDensityRange}
                  onToggleReactivity={toggleReactivity}
                  onToggleState={toggleState}
                  onToggleBlock={toggleBlock}
                  onReset={resetFilters}
                  hasActiveFilters={hasActiveFilters}
                  maxMass={maxMass}
                  maxDensity={maxDensity}
                />
              </div>
            </aside>
          )}

          {/* Periodic Grid */}
          <main className="flex-1 min-w-0">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {isLoading ? (
                <LoadingSkeleton />
              ) : (
                <>
                  <div className="mb-4 flex items-center justify-between">
                    <p className="text-sm text-muted-foreground">
                      Showing <span className="font-semibold">{filteredElements.length}</span> of 118 elements
                    </p>
                    {selectedElement && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-sm"
                      >
                        <Badge variant="outline">
                          {selectedElement.symbol} - {selectedElement.name}
                        </Badge>
                      </motion.div>
                    )}
                  </div>
                  
                  <PeriodicGrid
                    elements={filteredElements}
                    onElementClick={handleElementClick}
                    selectedElement={selectedElement}
                  />
                </>
              )}
            </motion.div>
          </main>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {isMobile ? (
        <Drawer open={isFilterOpen} onOpenChange={setIsFilterOpen}>
          <DrawerContent className="max-h-[85vh]">
            <FilterPanel
              filters={filters}
              onToggleCategory={toggleCategory}
              onSetMassRange={setMassRange}
              onSetDensityRange={setDensityRange}
              onToggleReactivity={toggleReactivity}
              onToggleState={toggleState}
              onToggleBlock={toggleBlock}
              onReset={resetFilters}
              hasActiveFilters={hasActiveFilters}
              maxMass={maxMass}
              maxDensity={maxDensity}
              onClose={() => setIsFilterOpen(false)}
            />
          </DrawerContent>
        </Drawer>
      ) : (
        <Sheet open={isFilterOpen} onOpenChange={setIsFilterOpen}>
          <SheetContent side="left" className="w-80 p-0">
            <FilterPanel
              filters={filters}
              onToggleCategory={toggleCategory}
              onSetMassRange={setMassRange}
              onSetDensityRange={setDensityRange}
              onToggleReactivity={toggleReactivity}
              onToggleState={toggleState}
              onToggleBlock={toggleBlock}
              onReset={resetFilters}
              hasActiveFilters={hasActiveFilters}
              maxMass={maxMass}
              maxDensity={maxDensity}
              onClose={() => setIsFilterOpen(false)}
            />
          </SheetContent>
        </Sheet>
      )}
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="space-y-6">
      <div className="grid gap-1 sm:gap-2" style={{
        gridTemplateColumns: 'repeat(18, minmax(40px, 60px))',
        gridTemplateRows: 'repeat(10, minmax(40px, 60px))',
      }}>
        {Array.from({ length: 118 }).map((_, i) => (
          <Skeleton key={i} className="w-full aspect-square rounded-lg" />
        ))}
      </div>
    </div>
  );
}

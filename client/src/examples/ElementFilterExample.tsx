import { useElementFilters } from "@/hooks/useElementFilters";
import { elementMetadata } from "@/data/elements";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import type { ElementCategorySlug } from "@/types/element";

export function ElementFilterExample() {
  const {
    filteredElements,
    facetCounts,
    filters,
    setSearchQuery,
    toggleCategory,
    clearFilters,
    hasActiveFilters,
  } = useElementFilters();

  return (
    <div className="container mx-auto p-6 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Periodic Elements Browser</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              type="text"
              placeholder="Search elements..."
              value={filters.searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1"
            />
            {hasActiveFilters && (
              <Button variant="outline" onClick={clearFilters}>
                Clear Filters
              </Button>
            )}
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-medium">Filter by Category</h3>
            <div className="flex flex-wrap gap-2">
              {Object.entries(elementMetadata.categories).map(([slug, meta]) => {
                const categorySlug = slug as ElementCategorySlug;
                const isActive = filters.categories.has(categorySlug);
                const count = facetCounts.categories[categorySlug];
                
                return (
                  <Button
                    key={slug}
                    variant={isActive ? "default" : "outline"}
                    size="sm"
                    onClick={() => toggleCategory(categorySlug)}
                  >
                    {meta.label}
                    {count && (
                      <Badge variant="secondary" className="ml-1">
                        {count}
                      </Badge>
                    )}
                  </Button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-medium">
              Results: {filteredElements.length} elements
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 max-h-96 overflow-y-auto">
              {filteredElements.slice(0, 50).map((element) => (
                <Card key={element.atomicNumber}>
                  <CardContent className="p-3">
                    <div className="flex items-center gap-2">
                      <div className="text-2xl font-bold">{element.symbol}</div>
                      <div className="flex-1">
                        <div className="text-sm font-medium">{element.name}</div>
                        <div className="text-xs text-muted-foreground">
                          #{element.atomicNumber} • {element.atomicMass.toFixed(2)} u
                        </div>
                      </div>
                    </div>
                    <Badge
                      className={`mt-2 ${
                        elementMetadata.categories[element.category].colorClass
                      }`}
                    >
                      {elementMetadata.categories[element.category].label}
                    </Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

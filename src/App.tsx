import { Card, CardContent } from "@/components/ui/card";
import { Atom } from "lucide-react";

function App() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background">
      <Card className="w-full max-w-md mx-4">
        <CardContent className="pt-6">
          <div className="flex mb-4 gap-2">
            <Atom className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold">Periodic Table SPA</h1>
          </div>

          <p className="mt-4 text-muted-foreground">
            Interactive periodic table application built with React, TypeScript, and Tailwind CSS.
          </p>
          
          <p className="mt-2 text-sm text-muted-foreground">
            Ready for periodic table feature development.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

export default App;
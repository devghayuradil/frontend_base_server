import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="p-8 space-y-4">
      <h1 className="h1-bold text-foreground">Welcome to NodePress</h1>
      <Button variant="outline" aria-label="Get Started">
        Get Started
      </Button>
      <p className="paragraph-regular text-muted-foreground max-w-2xl">
        Experience the power of a modern, agentic AI coding assistant. Build your next big thing with ease.
      </p>
    </div>
  );
}

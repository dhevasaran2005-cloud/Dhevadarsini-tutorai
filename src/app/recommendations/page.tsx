import { RecommendationsForm } from "@/components/recommendations-form";
import { Lightbulb } from "lucide-react";

export default function RecommendationsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <section className="text-center py-12 md:py-20">
        <Lightbulb className="mx-auto h-16 w-16 text-accent-yellow" />
        <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tight text-primary mt-4">
          Smart Recommendations
        </h1>
        <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
          Let our AI find the perfect tutor for you. Provide your learning history and preferences to get a personalized list of educators.
        </p>
      </section>

      <RecommendationsForm />
    </div>
  );
}

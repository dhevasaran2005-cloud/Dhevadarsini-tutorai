import { Chatbot } from "@/components/chatbot";
import { MessageSquare } from "lucide-react";

export default function ChatbotPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <section className="text-center py-12 md:py-20">
        <MessageSquare className="mx-auto h-16 w-16 text-primary" />
        <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tight text-primary mt-4">
          Tutor Chatbot
        </h1>
        <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
          Our AI tutor is here to help. Select a subject and start learning!
        </p>
      </section>

      <Chatbot />
    </div>
  );
}

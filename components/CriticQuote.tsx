import { CriticQuote as CriticQuoteType } from "@/lib/types";
import { Card, CardContent } from "./ui/Card";

interface CriticQuoteProps {
  quote: CriticQuoteType;
}

export function CriticQuote({ quote }: CriticQuoteProps) {
  return (
    <Card className="border-l-4 border-l-accent">
      <CardContent>
        <blockquote className="text-foreground italic">
          &ldquo;{quote.quote}&rdquo;
        </blockquote>
        <cite className="block mt-2 text-sm text-muted not-italic">
          —{" "}
          {quote.url ? (
            <a
              href={quote.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              {quote.source}
            </a>
          ) : (
            quote.source
          )}
        </cite>
      </CardContent>
    </Card>
  );
}

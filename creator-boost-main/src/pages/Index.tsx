import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "@/hooks/use-toast";
import {
  generateOptimization,
  type Platform,
  type Niche,
  type OptimizationResult,
} from "@/lib/contentOptimizer";
import {
  Ratio,
  Clock,
  CalendarClock,
  MessageSquareText,
  Hash,
  Megaphone,
  Copy,
  Check,
  Loader2,
  Instagram,
  Youtube,
  Sparkles,
} from "lucide-react";

const NICHES: { value: Niche; label: string; emoji: string }[] = [
  { value: "motivation", label: "Motivation", emoji: "🔥" },
  { value: "business", label: "Business", emoji: "💼" },
  { value: "fitness", label: "Fitness", emoji: "💪" },
  { value: "education", label: "Education", emoji: "📚" },
  { value: "tech", label: "Tech", emoji: "⚡" },
  { value: "entertainment", label: "Entertainment", emoji: "🎬" },
];

const RESULT_CARDS: {
  key: keyof OptimizationResult;
  label: string;
  icon: typeof Ratio;
}[] = [
  { key: "aspectRatio", label: "Aspect Ratio", icon: Ratio },
  { key: "duration", label: "Video Duration", icon: Clock },
  { key: "postingTime", label: "Best Posting Time", icon: CalendarClock },
  { key: "caption", label: "Optimized Caption", icon: MessageSquareText },
  { key: "hashtags", label: "Hashtags", icon: Hash },
  { key: "cta", label: "Call-to-Action", icon: Megaphone },
];

const Index = () => {
  const [platform, setPlatform] = useState<Platform>("instagram");
  const [niche, setNiche] = useState<Niche>("motivation");
  const [topic, setTopic] = useState("");
  const [result, setResult] = useState<OptimizationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleGenerate = () => {
    if (!topic.trim()) {
      toast({ title: "Please enter a video topic", variant: "destructive" });
      return;
    }
    setLoading(true);
    setResult(null);
    setTimeout(() => {
      setResult(generateOptimization(platform, niche, topic.trim()));
      setLoading(false);
    }, 600);
  };

  const handleCopy = async (key: string, text: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedKey(key);
    toast({ title: "Copied to clipboard!" });
    setTimeout(() => setCopiedKey(null), 1500);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5" />
        <div className="relative px-4 py-8 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary mb-4">
            <Sparkles className="h-3 w-3" />
            Content Optimizer
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Post<span className="text-primary">Fix</span>
          </h1>
          <p className="mt-2 text-sm sm:text-base text-muted-foreground max-w-xs mx-auto">
            Fix your content before posting
          </p>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 w-full max-w-xl mx-auto px-4 py-8 flex flex-col gap-7">
        {/* Platform selector */}
        <div>
          <label className="block text-xs font-medium text-muted-foreground mb-2 text-center uppercase tracking-wider">
            Platform
          </label>
          <div className="flex gap-3 justify-center">
            {(["instagram", "youtube"] as Platform[]).map((p) => {
              const isActive = platform === p;
              const Icon = p === "instagram" ? Instagram : Youtube;
              return (
                <button
                  key={p}
                  onClick={() => setPlatform(p)}
                  className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 border ${
                    isActive
                      ? "bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/25"
                      : "bg-card text-muted-foreground border-border hover:border-primary/40 hover:text-foreground"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {p === "instagram" ? "Instagram" : "YouTube"}
                </button>
              );
            })}
          </div>
        </div>

        {/* Niche selector */}
        <div>
          <label className="block text-xs font-medium text-muted-foreground mb-2 text-center uppercase tracking-wider">
            Niche
          </label>
          <div className="flex flex-wrap gap-2 justify-center">
            {NICHES.map((n) => (
              <button
                key={n.value}
                onClick={() => setNiche(n.value)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border transition-all duration-200 ${
                  niche === n.value
                    ? "border-primary bg-primary/10 text-primary shadow-sm"
                    : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
                }`}
              >
                <span>{n.emoji}</span>
                {n.label}
              </button>
            ))}
          </div>
        </div>

        {/* Topic input */}
        <div>
          <label className="block text-xs font-medium text-muted-foreground mb-2 text-center uppercase tracking-wider">
            Video Topic
          </label>
          <Input
            placeholder="e.g. How to wake up at 5 AM…"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
            className="text-base h-12 rounded-xl bg-card shadow-sm border-border focus-visible:ring-primary"
          />
        </div>

        {/* Generate button */}
        <Button
          onClick={handleGenerate}
          disabled={loading}
          size="lg"
          className="w-full h-12 text-base font-bold rounded-xl shadow-lg shadow-primary/20 transition-all duration-200 active:scale-[0.98] hover:shadow-xl hover:shadow-primary/30"
        >
          {loading ? (
            <>
              <Loader2 className="animate-spin" />
              Generating…
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4" />
              Generate Optimization
            </>
          )}
        </Button>

        {/* Output cards */}
        {result && (
          <section className="grid gap-4 sm:grid-cols-2" aria-label="Optimization results">
            {RESULT_CARDS.map(({ key, label, icon: Icon }, i) => (
              <Card
                key={key}
                className="animate-fade-in rounded-2xl border-border/60 bg-card shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-300 group"
                style={{ animationDelay: `${i * 80}ms`, animationFillMode: "both" }}
              >
                <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-primary/10">
                      <Icon className="h-3.5 w-3.5 text-primary" />
                    </div>
                    <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                      {label}
                    </CardTitle>
                  </div>
                  <button
                    onClick={() => handleCopy(key, result[key])}
                    className="p-1.5 rounded-lg hover:bg-secondary transition-colors opacity-0 group-hover:opacity-100"
                    aria-label={`Copy ${label}`}
                  >
                    {copiedKey === key ? (
                      <Check className="h-3.5 w-3.5 text-primary" />
                    ) : (
                      <Copy className="h-3.5 w-3.5 text-muted-foreground" />
                    )}
                  </button>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed text-foreground whitespace-pre-line">
                    {result[key]}
                  </p>
                </CardContent>
              </Card>
            ))}
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border px-4 py-5 text-center">
        <div className="flex justify-center gap-6 text-xs text-muted-foreground">
          <span className="hover:text-foreground cursor-pointer transition-colors">Terms</span>
          <span className="hover:text-foreground cursor-pointer transition-colors">Privacy</span>
          <span className="hover:text-foreground cursor-pointer transition-colors">Support</span>
        </div>
        <p className="mt-2 text-[10px] text-muted-foreground/60">
          Built for creators 🇮🇳
        </p>
      </footer>
    </div>
  );
};

export default Index;

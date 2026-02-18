// Content Optimizer Service
// All mock logic is isolated here for easy replacement with a real API later.

export type Platform = "instagram" | "youtube";
export type Niche = "motivation" | "business" | "fitness" | "education" | "tech" | "entertainment";

export interface OptimizationResult {
  aspectRatio: string;
  duration: string;
  postingTime: string;
  caption: string;
  hashtags: string;
  cta: string;
}

const postingTimes: Record<Platform, Record<Niche, string>> = {
  instagram: {
    motivation: "6:00 – 8:00 AM IST",
    business: "9:00 – 11:00 AM IST",
    fitness: "6:00 – 7:00 AM IST",
    education: "7:00 – 9:00 PM IST",
    tech: "12:00 – 2:00 PM IST",
    entertainment: "7:00 – 10:00 PM IST",
  },
  youtube: {
    motivation: "5:00 – 7:00 AM IST",
    business: "10:00 AM – 12:00 PM IST",
    fitness: "6:00 – 8:00 AM IST",
    education: "4:00 – 6:00 PM IST",
    tech: "2:00 – 4:00 PM IST",
    entertainment: "6:00 – 9:00 PM IST",
  },
};

const hashtagSets: Record<Platform, Record<Niche, string>> = {
  instagram: {
    motivation: "#motivation #mindset #hustle #grind #successmindset #dailymotivation #inspire #nevergiveup #growthmindset #reels",
    business: "#business #entrepreneur #startup #marketing #branding #smallbusiness #businesstips #growyourbusiness #ceo #reels",
    fitness: "#fitness #gym #workout #fitnessmotivation #bodybuilding #healthylifestyle #fitfam #exercise #gains #reels",
    education: "#education #learn #studytips #knowledge #students #edtech #studygram #learning #upsc #reels",
    tech: "#tech #technology #coding #programming #ai #gadgets #techreview #innovation #software #reels",
    entertainment: "#entertainment #funny #comedy #memes #viral #trending #fun #reelsinstagram #explore #reels",
  },
  youtube: {
    motivation: "#motivation #mindset #success #selfimprovement #growthmindset #inspirational #nevergiveup #shorts #youtube",
    business: "#business #entrepreneur #startup #marketing #money #investing #finance #businesstips #shorts #youtube",
    fitness: "#fitness #workout #gym #health #bodybuilding #exercise #fitnessmotivation #shorts #youtube",
    education: "#education #learning #studytips #students #knowledge #howto #tutorial #shorts #youtube",
    tech: "#tech #technology #review #gadgets #coding #ai #software #unboxing #shorts #youtube",
    entertainment: "#entertainment #funny #comedy #viral #trending #memes #reaction #vlog #shorts #youtube",
  },
};

function generateCaption(platform: Platform, niche: Niche, topic: string): string {
  const nicheLabel = niche.charAt(0).toUpperCase() + niche.slice(1);
  const templates: Record<Platform, string[]> = {
    instagram: [
      `${topic} — most creators get this wrong. Here's what actually works 👇`,
      `Stop scrolling. If you're into ${nicheLabel.toLowerCase()}, this is for you 🔥\n\n${topic} — broken down in 60 seconds.`,
      `"${topic}" — save this for later, you'll thank me 💡`,
    ],
    youtube: [
      `In this video, I break down ${topic} — everything you need to know as a ${nicheLabel.toLowerCase()} creator.`,
      `${topic} — the complete guide. Watch till the end for the bonus tip! 🎯`,
      `Most people don't understand ${topic}. In this video, I'll explain it step by step.`,
    ],
  };

  const options = templates[platform];
  return options[Math.floor(Math.random() * options.length)];
}

function generateCTA(platform: Platform, niche: Niche): string {
  const ctas: Record<Platform, string[]> = {
    instagram: [
      "💬 Drop a 🔥 if you agree! Save this post and share it with a creator friend.",
      "👉 Follow for daily tips. Comment your biggest challenge below!",
      "📌 Save this reel for later — you'll need it!",
    ],
    youtube: [
      "👍 Like this video if it helped! Subscribe and hit the bell 🔔 for more.",
      "💬 Comment your thoughts below — I read every single one!",
      "🔔 Subscribe for weekly videos on everything ${niche}. Share this with someone who needs it!",
    ],
  };

  const options = ctas[platform];
  return options[Math.floor(Math.random() * options.length)].replace("${niche}", niche);
}

/**
 * Generate content optimization recommendations.
 * Replace this function body with an API call when ready.
 */
export function generateOptimization(
  platform: Platform,
  niche: Niche,
  topic: string
): OptimizationResult {
  const isInstagram = platform === "instagram";

  return {
    aspectRatio: isInstagram ? "9:16 (Vertical Reel)" : "16:9 (Landscape)",
    duration: isInstagram ? "30 – 60 seconds" : "8 – 12 minutes",
    postingTime: postingTimes[platform][niche],
    caption: generateCaption(platform, niche, topic),
    hashtags: hashtagSets[platform][niche],
    cta: generateCTA(platform, niche),
  };
}

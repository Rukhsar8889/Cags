export type SeoMetricInput = {
  id?: string;
  title: string;
  slug: string;
  content: string;
  excerpt?: string;
  keywords?: string[];
  image?: string;
  date: string;
  Canonical?: string;
};

export type IndexedStatus = 'Indexed' | 'Pending' | 'Needs fix';

export type SeoMetricResult = {
  technicalScore: number;
  onPageScore: number;
  readabilityScore: number;
  crawlScore: number;
  indexedStatus: IndexedStatus;
  mainKeyword: string;
  keywordRanking: string;
};

const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const clampScore = (score: number) => Math.max(0, Math.min(100, Math.round(score)));

const computeReadabilityScore = (content: string) => {
  if (!content) return 40;
  const sentences = content.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  const words = content.split(/\s+/).filter(Boolean);
  const averageSentenceLength = sentences.length ? words.length / sentences.length : words.length;
  let score = 100;

  if (words.length < 300) {
    score -= 25;
  } else if (words.length < 600) {
    score -= 10;
  }

  if (averageSentenceLength > 22) {
    score -= 25;
  } else if (averageSentenceLength > 16) {
    score -= 10;
  }

  const complexWords = words.filter((word) => word.length > 12).length;
  if (complexWords / Math.max(words.length, 1) > 0.05) {
    score -= 10;
  }

  return clampScore(score);
};

const computeCrawlScore = (input: SeoMetricInput) => {
  let score = 100;

  if (!slugRegex.test(input.slug)) {
    score -= 20;
  }

  if (!input.image) {
    score -= 15;
  }

  if (!input.content || input.content.length < 500) {
    score -= 20;
  }

  const headingCount = (input.content.match(/<h[1-6]>/gi) || []).length;
  if (headingCount < 2) {
    score -= 10;
  }

  const linkCount = (input.content.match(/<a\s/gi) || []).length;
  if (linkCount === 0) {
    score -= 10;
  }

  return clampScore(score);
};

const computeIndexedStatus = (input: SeoMetricInput): IndexedStatus => {
  const publishedDate = new Date(input.date);
  const daysSincePublish = (Date.now() - publishedDate.getTime()) / (1000 * 60 * 60 * 24);

  if (!slugRegex.test(input.slug) || !input.Canonical) {
    return 'Needs fix';
  }

  if (daysSincePublish < 3) {
    return 'Pending';
  }

  return 'Indexed';
};

export const calculateSeoMetrics = (input: SeoMetricInput): SeoMetricResult => {
  let technicalScore = 100;

  if (input.title.length < 30 || input.title.length > 60) {
    technicalScore -= 20;
  }

  const metaDescription = input.excerpt ?? input.content?.slice(0, 160) ?? '';
  if (metaDescription.length < 120) {
    technicalScore -= 15;
  } else if (metaDescription.length > 170) {
    technicalScore -= 10;
  }

  if (!slugRegex.test(input.slug)) {
    technicalScore -= 25;
  }

  let onPageScore = 100;
  const wordCount = input.content?.split(/\s+/).length ?? 0;
  if (wordCount < 300) {
    onPageScore -= 25;
  }

  const mainKeyword = input.keywords?.[0];
  if (mainKeyword) {
    const keywordLower = mainKeyword.toLowerCase();
    if (!input.title.toLowerCase().includes(keywordLower)) {
      onPageScore -= 15;
    }
    const intro = input.content?.substring(0, 500).toLowerCase() ?? '';
    if (!intro.includes(keywordLower)) {
      onPageScore -= 15;
    }
  } else {
    onPageScore -= 10;
  }

  const readabilityScore = computeReadabilityScore(input.content);
  const crawlScore = computeCrawlScore(input);
  const indexedStatus = computeIndexedStatus(input);

  const keywordRanking = (() => {
    const composite = (technicalScore + onPageScore + readabilityScore + crawlScore) / 4;
    if (!mainKeyword) return 'Keyword missing';
    if (composite >= 85) return 'Top 10 target';
    if (composite >= 65) return 'Top 20 opportunity';
    return 'Needs optimization';
  })();

  return {
    technicalScore: clampScore(technicalScore),
    onPageScore: clampScore(onPageScore),
    readabilityScore,
    crawlScore,
    indexedStatus,
    mainKeyword: mainKeyword ?? 'Not provided',
    keywordRanking,
  };
};

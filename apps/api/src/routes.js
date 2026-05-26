const sampleInfluencers = [
  { id: 'inf_1', name: 'Ava Lens', platform: 'Instagram', niche: 'Beauty', followers: 240000, engagementRate: 5.8, fakeFollowerPct: 7.1, roiPrediction: 3.4 },
  { id: 'inf_2', name: 'Leo Forge', platform: 'YouTube', niche: 'Fitness', followers: 120000, engagementRate: 8.2, fakeFollowerPct: 4.2, roiPrediction: 4.1 }
];

const sampleBrands = [
  { id: 'br_1', name: 'NovaSkin', niche: 'Skincare', budgetEstimate: 45000, campaignFrequency: 'weekly', partnershipProbability: 0.82 },
  { id: 'br_2', name: 'TrailFuel', niche: 'Sports Nutrition', budgetEstimate: 68000, campaignFrequency: 'bi-weekly', partnershipProbability: 0.77 }
];

export function registerRoutes(app) {
  app.get('/api/influencers', async () => ({ data: sampleInfluencers, total: sampleInfluencers.length }));
  app.get('/api/brands', async () => ({ data: sampleBrands, total: sampleBrands.length }));
  app.get('/api/analytics/overview', async () => ({
    pipeline: { leads: 104, contacted: 76, replied: 33, bookedCalls: 12 },
    performance: { openRate: 61.5, replyRate: 26.4, conversionRate: 11.5, positiveSentiment: 72.3 },
    aiInsights: [
      'Beauty micro-creators in US/CA are trending +18% this week.',
      'Creators with ER > 6% and weekly frequency outperform by 1.8x ROI.'
    ]
  }));
  app.post('/api/ai/outreach-generate', async (req) => {
    const { brand, influencer, tone = 'professional' } = req.body || {};
    return {
      message: `Hi ${brand || 'Brand Team'}, I loved your recent campaigns. ${influencer || 'Our creator'} has authentic engagement and strong category fit. Can we share a fast collaboration concept?`,
      tone,
      provider: process.env.OLLAMA_BASE_URL ? 'ollama' : 'openai'
    };
  });
}

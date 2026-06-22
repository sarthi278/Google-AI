/* ============================================
   CivicPulse — AI Response Engine
   ============================================ */

const responses = [
  {
    keywords: ['traffic', 'congestion', 'commute', 'road', 'route'],
    domain: 'Urban Mobility',
    answers: [
      `Based on real-time traffic analysis, here are my findings:\n\n**Current Congestion Hotspots:**\n• Route 7 (Downtown → Riverside): 42% above baseline — recommend diversion via Route 12\n• Sunset Blvd intersection: Signal timing causing 8-min delays at peak hours\n\n**Predictive Insight:** Historical patterns suggest congestion will peak at **5:30 PM** today. I recommend activating adaptive signal timing 15 minutes early.\n\n**Impact:** This adjustment could reduce average commute time by **12%** and lower carbon emissions from idling vehicles by an estimated 3.2 tonnes/day.`,
      `I've analyzed 30 days of mobility data across all districts:\n\n**Key Findings:**\n• Average congestion index improved from 6.8 to 5.4 (↓21%)\n• Metro ridership is up 15% since the new express route launched\n• Bike-share usage correlates strongly with AQI < 50 (good air quality days)\n\n**Recommendation:** Expand bike-share stations in University Quarter — demand models show 40% unmet capacity during weekday mornings.\n\n**Projected Impact:** +2,200 daily bike trips, reducing vehicular traffic by ~1,800 trips.`,
      `Analyzing traffic patterns for optimal route planning:\n\n**AI-Optimized Route Suggestions:**\n1. During AM peak (7:30-9:00): Use Route 12 → Harbor connector — saves avg 14 min\n2. During PM peak (5:00-6:30): Northbridge bypass avoids downtown gridlock\n3. Weekend: Direct routes are optimal with 60% lower congestion\n\n**Smart Signal Recommendation:** Adjusting 12 intersections on Route 7 could improve throughput by 23%.`
    ]
  },
  {
    keywords: ['safety', 'crime', 'incident', 'emergency', 'police', 'patrol'],
    domain: 'Public Safety',
    answers: [
      `Public safety analysis across all districts:\n\n**Incident Trends (30-day):**\n• Overall incidents: ↓8.3% vs previous period\n• Average response time: 5.4 min (target: < 6 min) ✅\n• Highest activity zone: Downtown Core (32% of total incidents)\n\n**Predictive Risk Assessment:**\nMy models identify **Zone 4 (Industrial Park)** as having elevated risk for the next 72 hours based on historical patterns and upcoming events.\n\n**Recommendation:** Temporarily reallocate 2 patrol units from Zone 8 (low-activity period) to Zone 4 during evening hours (6 PM - 2 AM).`,
      `Emergency preparedness status report:\n\n**Current Readiness: 87/100** ⭐\n\n• Fire stations: All 6 units staffed and operational\n• EMS: 14 of 16 ambulances available\n• Emergency shelters: 3 activated, capacity for 2,400 residents\n\n**AI Insight:** Based on weather forecasting data, there's a 34% probability of severe weather in the next 48 hours. I recommend pre-positioning emergency supplies at shelters in Riverside and Harbor Point.\n\n**Automated Actions Available:**\n1. Send emergency preparedness notifications to affected districts\n2. Activate additional shelter capacity\n3. Coordinate with hospitals for surge preparation`
    ]
  },
  {
    keywords: ['health', 'hospital', 'doctor', 'medical', 'flu', 'vaccine', 'er', 'bed'],
    domain: 'Healthcare',
    answers: [
      `Healthcare system analysis:\n\n**Hospital Capacity Overview:**\n• Metro General: 89% occupied (↑3% from yesterday)\n• Riverside Medical: 78% occupied — best availability\n• University Health: 82% occupied\n\n**AI Prediction:** Based on seasonal patterns and current flu surveillance data, I project a **22% increase in ER visits** over the next 2 weeks.\n\n**Recommended Actions:**\n1. Activate overflow protocols at Metro General\n2. Increase telehealth availability to reduce non-emergency ER visits\n3. Deploy mobile vaccination unit to University Quarter (lowest coverage: 76%)\n\n**Estimated Impact:** These measures could prevent 340 unnecessary ER visits and save $180,000 in emergency care costs.`,
      `Community wellness deep-dive:\n\n**Vaccination Coverage Analysis:**\n• City average: 84.2% (target: 90%)\n• Lowest coverage: Harbor Point (76.3%) and Industrial Park (78.1%)\n• Highest coverage: University Quarter (92.4%)\n\n**AI Insight:** Demographic analysis shows vaccination gaps correlate with limited clinic access (>2 mile walk distance). Mobile clinic deployment in underserved areas could close the gap by an estimated 8-12 percentage points.\n\n**Wellness Score Trend:** Improving steadily at +0.3 points/month. Current trajectory reaches target by Q4.`
    ]
  },
  {
    keywords: ['air', 'pollution', 'environment', 'carbon', 'emission', 'green', 'climate', 'aqi', 'tree', 'water quality'],
    domain: 'Environment',
    answers: [
      `Environmental monitoring report:\n\n**Air Quality Analysis:**\n• Current city-wide AQI: 42 (Good) ✅\n• Highest AQI district: Industrial Park (78 — Moderate)\n• PM2.5 levels: 18 μg/m³ (below WHO guideline of 25)\n\n**Carbon Emissions Tracking:**\n• YTD emissions: 3.2M tonnes (↓12% vs target trajectory)\n• Transportation: 42% of emissions (largest sector)\n• Buildings: 31%, Industry: 27%\n\n**AI Recommendation:** Implementing the proposed green corridor connecting Greenwood Heights to Riverside could:\n• Reduce local temperatures by 2-3°C (urban heat island effect)\n• Improve AQI in adjacent areas by 15-20%\n• Sequester an additional 450 tonnes CO₂/year`,
      `Environmental sustainability dashboard:\n\n**Green Coverage Progress:**\n• Current: 28.4% (target: 35% by 2028)\n• New trees planted this quarter: 2,340\n• Urban gardens active: 18 community plots\n\n**Water Quality Index:**\n• City average: 88/100 (Good)\n• All water treatment plants operating within parameters\n• Reservoir levels: 82% capacity\n\n**AI Alert:** Predictive models show AQI in District 3 (Industrial Park) may exceed "Moderate" threshold by Thursday due to forecast weather patterns (low wind + temperature inversion). Recommend issuing preventive advisory.`
    ]
  },
  {
    keywords: ['energy', 'power', 'solar', 'wind', 'grid', 'electricity', 'renewable', 'utility', 'waste'],
    domain: 'Energy',
    answers: [
      `Energy grid intelligence report:\n\n**Current Grid Status:**\n• Load: 72.4% of capacity (healthy range)\n• Renewable contribution: 34.8% (solar: 22%, wind: 9%, hydro: 3.8%)\n• Peak demand today: 285 MW (predicted peak: 295 MW at 6 PM)\n\n**AI Optimization Opportunities:**\n1. **Load Shifting:** Moving 15 MW of non-critical operations to off-peak hours (11 PM - 5 AM) could save **$12,400/day** in energy costs\n2. **Battery Storage:** Current solar overproduction (11 AM - 2 PM) can charge grid batteries for evening peak coverage\n3. **Smart Building Integration:** 23 commercial buildings could participate in demand response — potential 8 MW reduction during peaks\n\n**Forecast:** Tomorrow's solar generation expected to be 18% higher due to clear skies.`,
      `Waste management & resource optimization:\n\n**Collection Efficiency: 87%** (target: 92%)\n\n• Recycling rate: 48.2% (↑2.3% this quarter)\n• Organic diversion: 31.5%\n• Landfill reduction: on track for 15% annual decrease\n\n**AI-Optimized Routes:** I've identified 3 collection route modifications that could:\n• Reduce fuel consumption by 18%\n• Cover 12% more households in the same time window\n• Lower fleet maintenance costs by $8,200/month\n\n**Smart Bin Data:** 42 smart bins in Downtown Core report 23% average fill rate — suggest bi-weekly collection instead of daily, saving $3,400/month.`
    ]
  },
  {
    keywords: ['citizen', 'feedback', 'complaint', 'satisfaction', 'service', 'request', 'engagement', 'sentiment'],
    domain: 'Citizen Engagement',
    answers: [
      `Citizen engagement analytics:\n\n**Satisfaction Overview (5-point scale):**\n• Overall: 3.9/5.0 (↑0.2 from last quarter)\n• Best rated: Parks & Recreation (4.3/5.0)\n• Needs attention: Road Maintenance (3.1/5.0)\n\n**Sentiment Analysis (NLP-powered):**\n• Positive mentions: 56% (Parks, Libraries, Digital Services)\n• Negative mentions: 18% (Potholes, Street Lighting, Noise)\n• Neutral: 26%\n\n**AI Insight:** The trail renovation in Greenwood Heights generated a 340% increase in positive social media mentions. Citizens are requesting similar improvements in Sunset Gardens and Harbor Point.\n\n**Recommendation:** Prioritize road maintenance in Downtown Core — it's the #1 complaint driver and resolving the top 10 pothole reports would impact satisfaction scores for 8,400 residents.`,
      `Service request intelligence:\n\n**Current Queue Status:**\n• Open requests: 218\n• Average resolution time: 3.4 days (target: < 5 days) ✅\n• Overdue (>7 days): 12 requests\n\n**AI-Prioritized Action Items:**\n1. 🔴 Street light outage on Main St & 5th Ave — safety concern, 14 reports\n2. 🟡 Playground equipment repair at Central Park — 8 reports, community impact\n3. 🟡 Water pressure issue in Northbridge Block 7 — escalating trend\n\n**Digital Adoption:** Online service portal usage grew 23% this month. Mobile app downloads: 4,200 new users. This shift is reducing call center volume by 15%.`
    ]
  },
  {
    keywords: ['predict', 'forecast', 'future', 'trend', 'next week', 'tomorrow', 'projection'],
    domain: 'Predictive Analytics',
    answers: [
      `Here's my multi-domain forecast for the next 7 days:\n\n**🚗 Mobility:** Congestion expected to increase 15% due to the downtown festival (Friday-Sunday). Recommend enhanced public transit schedules.\n\n**🏥 Healthcare:** Flu-related ER visits projected to rise 22%. Pre-positioning surge staff recommended for Metro General.\n\n**🌿 Environment:** AQI will likely stay in "Good" range (30-50) through the week, with a possible "Moderate" spike Thursday in Industrial Park.\n\n**⚡ Energy:** Solar generation forecast is excellent (clear skies Mon-Thu). Grid load peak expected Friday at 6 PM during festival.\n\n**👥 Engagement:** Service request volume typically increases 30% during city events. Recommend pre-allocating response teams.\n\n**Confidence Level:** These predictions are based on 2 years of historical data with 84-91% accuracy across domains.`
    ]
  },
  {
    keywords: ['overview', 'summary', 'dashboard', 'status', 'how', 'city', 'overall', 'report'],
    domain: 'Executive Overview',
    answers: [
      `**Metro City Decision Intelligence Summary**\n\n📊 **City Health Score: 81/100** (↑3 from last month)\n\n**Domain Performance:**\n| Domain | Score | Trend | Status |\n|--------|-------|-------|--------|\n| Mobility | 74/100 | ↑2.3 | 🟡 Moderate |\n| Safety | 83/100 | ↑1.8 | 🟢 Good |\n| Healthcare | 79/100 | ↓0.5 | 🟡 Moderate |\n| Environment | 76/100 | ↑4.2 | 🟢 Improving |\n| Energy | 85/100 | ↑2.1 | 🟢 Good |\n| Engagement | 72/100 | ↑3.6 | 🟡 Improving |\n\n**Top 3 AI Priorities Today:**\n1. Address ER capacity at Metro General (94% occupied)\n2. Optimize Route 7 traffic signals before PM peak\n3. Issue environmental advisory for Industrial Park AQI trend\n\n**Data Sources:** 847 active sensors, 12 department feeds, 3 satellite streams, 28,000+ citizen data points processed in the last 24 hours.`
    ]
  }
];

// Default response for unmatched queries
const defaultResponses = [
  `I've analyzed your query across all available datasets. Here's what I found:\n\n**Cross-Domain Analysis:**\nYour question touches on multiple aspects of community intelligence. Let me provide a comprehensive view:\n\n• **Data Coverage:** We're currently monitoring 847 sensors across 8 districts\n• **Active Insights:** 24 AI-generated recommendations are pending review\n• **System Status:** All data pipelines operational, <2 second latency\n\nCould you specify which domain you'd like me to focus on? I can provide detailed analysis for:\n• Urban Mobility & Transportation\n• Public Safety & Emergency\n• Healthcare & Wellness\n• Environment & Climate\n• Energy & Utilities\n• Citizen Engagement`,
  `Great question! Let me pull relevant data from our integrated intelligence platform.\n\n**Quick Stats:**\n• Currently processing data from 8 districts, covering 443,800 residents\n• AI models running 156 predictive scenarios per hour\n• Last 24h: 12 actionable insights generated, 8 automated alerts sent\n\nFor a more targeted analysis, try asking about specific topics like:\n• "What's the traffic situation right now?"\n• "How are our hospitals performing?"\n• "What are citizens most concerned about?"\n• "Predict next week's trends"\n• "Show me the environmental report"`
];

/**
 * Process a user query and return an AI response
 */
export function getAIResponse(query) {
  const lowerQuery = query.toLowerCase();

  // Find matching response category
  for (const category of responses) {
    const matchCount = category.keywords.filter(kw => lowerQuery.includes(kw)).length;
    if (matchCount > 0) {
      const answer = category.answers[Math.floor(Math.random() * category.answers.length)];
      return {
        text: answer,
        domain: category.domain,
        confidence: Math.min(0.95, 0.7 + matchCount * 0.08)
      };
    }
  }

  // Default response
  return {
    text: defaultResponses[Math.floor(Math.random() * defaultResponses.length)],
    domain: 'General',
    confidence: 0.6
  };
}

/**
 * Get contextual suggestions based on current page
 */
export function getSuggestions(currentPage) {
  const suggestions = {
    dashboard: [
      'Give me the city overview',
      'What are today\'s top priorities?',
      'Predict next week\'s trends',
      'Which domain needs attention?'
    ],
    mobility: [
      'Analyze current traffic patterns',
      'Optimize Route 7 signals',
      'Compare transit ridership trends',
      'Predict tomorrow\'s congestion'
    ],
    safety: [
      'Show incident breakdown',
      'Which zones need more patrols?',
      'Emergency readiness report',
      'Predict weekend incident patterns'
    ],
    healthcare: [
      'Hospital capacity status',
      'Flu forecast for next 2 weeks',
      'Vaccination gap analysis',
      'ER wait time optimization'
    ],
    environment: [
      'Current air quality analysis',
      'Carbon emission progress',
      'Water quality report',
      'Green space expansion plan'
    ],
    energy: [
      'Grid load optimization',
      'Renewable energy forecast',
      'Waste collection efficiency',
      'Smart building opportunities'
    ],
    engagement: [
      'Citizen satisfaction report',
      'Top service complaints',
      'Sentiment analysis results',
      'Digital adoption trends'
    ]
  };

  return suggestions[currentPage] || suggestions.dashboard;
}

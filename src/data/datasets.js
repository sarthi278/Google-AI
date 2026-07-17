/* ============================================
   CivicPulse — Static Datasets
   ============================================ */

import { randomBetween, randomFloat, generateDayLabels, generateHourLabels, generateMonthLabels } from '../utils/helpers.js';

/* ── Helper: Generate trend data ── */
function generateTrend(baseValue, count, variance, trend = 0) {
  const data = [];
  let current = baseValue;
  for (let i = 0; i < count; i++) {
    current += (Math.random() - 0.5) * variance + trend;
    current = Math.max(0, current);
    data.push(parseFloat(current.toFixed(1)));
  }
  return data;
}

function generateSeasonalTrend(base, count, amplitude, phase = 0) {
  return Array.from({ length: count }, (_, i) => {
    const seasonal = Math.sin((i + phase) * Math.PI / (count / 2)) * amplitude;
    const noise = (Math.random() - 0.5) * amplitude * 0.3;
    return parseFloat((base + seasonal + noise).toFixed(1));
  });
}

/* ── City Districts ── */
export const districts = [
  { id: 1, name: 'Connaught Place',    lat: 28.6304, lng: 77.2177, population: 152400 },
  { id: 2, name: 'South Extension',    lat: 28.5684, lng: 77.2198, population: 264200 },
  { id: 3, name: 'Vasant Vihar',       lat: 28.5583, lng: 77.1601, population: 153100 },
  { id: 4, name: 'Okhla Industrial',   lat: 28.5284, lng: 77.2721, population: 228900 },
  { id: 5, name: 'North Campus',       lat: 28.6874, lng: 77.2046, population: 171800 },
  { id: 6, name: 'Chandni Chowk',      lat: 28.6505, lng: 77.2303, population: 345600 },
  { id: 7, name: 'Karol Bagh',         lat: 28.6519, lng: 77.1895, population: 258300 },
  { id: 8, name: 'Dwarka Sector 21',   lat: 28.5521, lng: 77.0583, population: 239700 }
];

/* ── Dashboard ── */
export function getDashboardData() {
  const dayLabels = generateDayLabels(30);
  return {
    cityHealthScore: randomBetween(72, 88),
    totalPopulation: 443800,
    activeAlerts: randomBetween(3, 12),
    aiInsightsToday: randomBetween(18, 35),
    domainScores: [
      { name: 'Urban Mobility',   score: randomBetween(65, 85), trend: randomFloat(-3, 5), icon: 'car',    color: 'primary' },
      { name: 'Public Safety',    score: randomBetween(70, 90), trend: randomFloat(-2, 4), icon: 'shield', color: 'success' },
      { name: 'Healthcare',       score: randomBetween(68, 88), trend: randomFloat(-4, 3), icon: 'heart',  color: 'danger' },
      { name: 'Environment',      score: randomBetween(60, 82), trend: randomFloat(-5, 6), icon: 'leaf',   color: 'success' },
      { name: 'Energy',           score: randomBetween(72, 92), trend: randomFloat(-2, 5), icon: 'zap',    color: 'warning' },
      { name: 'Citizen Engagement', score: randomBetween(55, 80), trend: randomFloat(-3, 7), icon: 'users', color: 'accent' }
    ],
    trendData: {
      labels: dayLabels,
      overall: generateTrend(78, 30, 4, 0.1),
      mobility: generateTrend(72, 30, 5, 0.05),
      safety: generateTrend(80, 30, 3, 0.08)
    },
    recentAlerts: [
      { type: 'warning', title: 'Traffic Congestion Alert', message: 'Ring Road experiencing 40% above normal congestion', time: '12m ago', domain: 'Mobility' },
      { type: 'info', title: 'Air Quality Update', message: 'AQI improved to 142 (Moderate) across all districts', time: '28m ago', domain: 'Environment' },
      { type: 'danger', title: 'ER Capacity Warning', message: 'AIIMS New Delhi at 94% capacity', time: '45m ago', domain: 'Healthcare' },
      { type: 'success', title: 'Energy Goal Achieved', message: 'Solar generation exceeded daily target by 12%', time: '1h ago', domain: 'Energy' },
      { type: 'info', title: 'Citizen Feedback Spike', message: '23 new Swachh Bharat requests in North Campus', time: '1h ago', domain: 'Engagement' },
      { type: 'warning', title: 'Water Usage Anomaly', message: 'Okhla Industrial water consumption 30% above baseline', time: '2h ago', domain: 'Energy' }
    ]
  };
}

/* ── Mobility ── */
export function getMobilityData() {
  const hourLabels = generateHourLabels();
  const dayLabels = generateDayLabels(30);
  return {
    metrics: {
      congestionIndex: randomFloat(3.2, 7.8, 1),
      avgCommuteTime: randomBetween(22, 38),
      transitRidership: randomBetween(124000, 186000),
      parkingAvailability: randomBetween(32, 68),
      activeIncidents: randomBetween(2, 8),
      bikeShareTrips: randomBetween(3200, 6800)
    },
    congestionByHour: {
      labels: hourLabels,
      data: [12, 15, 10, 8, 9, 18, 42, 78, 85, 62, 48, 45, 52, 48, 45, 55, 72, 88, 75, 52, 38, 28, 20, 15]
    },
    transitRidership: {
      labels: dayLabels,
      bus: generateTrend(45000, 30, 5000, 100),
      metro: generateTrend(62000, 30, 4000, 200),
      bikeShare: generateTrend(4500, 30, 800, 50)
    },
    districtCongestion: districts.map(d => ({
      ...d,
      congestion: randomFloat(1.5, 9.2, 1),
      level: ['low', 'moderate', 'high', 'severe'][randomBetween(0, 3)]
    })),
    topRoutes: [
      { name: 'Ring Road (AIIMS → Dhaula Kuan)',   delay: randomBetween(18, 42), trend: 'up' },
      { name: 'NH-48 (Gurgaon → Delhi)',           delay: randomBetween(25, 55), trend: 'up' },
      { name: 'Outer Ring Road (Nehru Place)',     delay: randomBetween(15, 32), trend: 'neutral' },
      { name: 'Barapullah Flyover',                delay: randomBetween(10, 25), trend: 'up' },
      { name: 'Mathura Road (Ashram Chowk)',       delay: randomBetween(24, 40), trend: 'down' }
    ]
  };
}

/* ── Public Safety ── */
export function getSafetyData() {
  const dayLabels = generateDayLabels(30);
  const monthLabels = generateMonthLabels();
  return {
    metrics: {
      totalIncidents: randomBetween(42, 78),
      avgResponseTime: randomFloat(4.2, 7.8, 1),
      resolvedToday: randomBetween(28, 55),
      activePaivols: randomBetween(18, 32),
      crimeRateChange: randomFloat(-8, 3, 1),
      emergencyCalls: randomBetween(85, 160)
    },
    incidentTypes: {
      labels: ['Traffic', 'Theft', 'Vandalism', 'Medical', 'Fire', 'Noise', 'Other'],
      data: [28, 18, 12, 15, 5, 14, 8]
    },
    responseTimeByDistrict: districts.map(d => ({
      name: d.name,
      avgTime: randomFloat(3.5, 8.5, 1),
      trend: randomFloat(-1.5, 1.5, 1)
    })),
    incidentTrend: {
      labels: dayLabels,
      incidents: generateTrend(55, 30, 10, -0.2),
      resolved: generateTrend(48, 30, 8, 0.1)
    },
    monthlyTrend: {
      labels: monthLabels,
      data: generateSeasonalTrend(60, 12, 15, 2)
    },
    riskZones: districts.map(d => ({
      ...d,
      riskLevel: randomFloat(0.1, 0.9, 2),
      riskCategory: ['Low', 'Low', 'Moderate', 'Moderate', 'High'][randomBetween(0, 4)]
    }))
  };
}

/* ── Healthcare ── */
export function getHealthcareData() {
  const dayLabels = generateDayLabels(30);
  return {
    metrics: {
      bedOccupancy: randomFloat(72, 94, 1),
      avgERWait: randomBetween(18, 45),
      vaccinationRate: randomFloat(78, 92, 1),
      wellnessScore: randomBetween(68, 85),
      activeOutbreaks: randomBetween(0, 3),
      teleHealthSessions: randomBetween(120, 280)
    },
    bedsByFacility: [
      { name: 'AIIMS New Delhi',             total: 2450, occupied: randomBetween(2140, 2400), er_wait: randomBetween(35, 140) },
      { name: 'Safdarjung Hospital',         total: 2800, occupied: randomBetween(2500, 2765), er_wait: randomBetween(42, 135) },
      { name: 'Apollo Indraprastha',         total: 720,  occupied: randomBetween(540, 705), er_wait: randomBetween(10, 40) },
      { name: 'Max Super Speciality',        total: 585,  occupied: randomBetween(455, 580), er_wait: randomBetween(18, 45) }
    ],
    diseaseSurveillance: {
      labels: dayLabels,
      flu: generateSeasonalTrend(45, 30, 30, 4),
      covid: generateTrend(12, 30, 5, -0.1),
      gastro: generateTrend(8, 30, 3, 0)
    },
    vaccinationByDistrict: districts.map(d => ({
      name: d.name,
      rate: randomFloat(72, 95, 1),
      change: randomFloat(-2, 5, 1)
    })),
    wellnessTrend: {
      labels: dayLabels,
      data: generateTrend(75, 30, 3, 0.1)
    }
  };
}

/* ── Environment ── */
export function getEnvironmentData() {
  const dayLabels = generateDayLabels(30);
  const hourLabels = generateHourLabels();
  return {
    metrics: {
      aqi: randomBetween(28, 85),
      carbonEmissions: randomFloat(2.4, 4.8, 1),
      greenCoverage: randomFloat(22, 35, 1),
      waterQuality: randomBetween(72, 95),
      recyclingRate: randomFloat(38, 62, 1),
      treesCovered: randomBetween(42000, 58000)
    },
    aqiByDistrict: districts.map(d => ({
      ...d,
      aqi: randomBetween(20, 110),
      category: ['Good', 'Good', 'Moderate', 'Moderate', 'Unhealthy for Sensitive'][randomBetween(0, 4)]
    })),
    aqiTrend: {
      labels: dayLabels,
      pm25: generateSeasonalTrend(35, 30, 20, 1),
      pm10: generateSeasonalTrend(50, 30, 25, 2),
      ozone: generateSeasonalTrend(28, 30, 12, 3)
    },
    carbonTracking: {
      labels: generateMonthLabels(),
      actual: [4.2, 4.0, 3.8, 3.6, 3.5, 3.4, 3.3, 3.2, 3.1, 3.0, 2.9, 2.8],
      target: [4.0, 3.8, 3.6, 3.4, 3.2, 3.0, 2.8, 2.6, 2.5, 2.4, 2.3, 2.2]
    },
    hourlyAqi: {
      labels: hourLabels,
      data: [25, 22, 20, 19, 18, 20, 28, 42, 55, 48, 42, 38, 40, 42, 38, 35, 45, 52, 48, 38, 32, 28, 25, 23]
    }
  };
}

/* ── Energy ── */
export function getEnergyData() {
  const dayLabels = generateDayLabels(30);
  const hourLabels = generateHourLabels();
  return {
    metrics: {
      gridLoad: randomFloat(62, 88, 1),
      renewableShare: randomFloat(28, 45, 1),
      peakDemand: randomFloat(245, 320, 0),
      waterConsumption: randomFloat(12.5, 18.2, 1),
      wasteCollected: randomBetween(420, 580),
      costSavings: randomFloat(8, 22, 1)
    },
    gridLoadByHour: {
      labels: hourLabels,
      demand: [42, 38, 35, 33, 32, 35, 52, 72, 85, 78, 72, 68, 65, 68, 72, 78, 82, 88, 80, 68, 58, 52, 48, 44],
      capacity: Array(24).fill(95),
      renewable: [2, 1, 1, 1, 1, 3, 8, 18, 28, 32, 35, 36, 38, 36, 34, 30, 22, 12, 5, 2, 1, 1, 1, 1]
    },
    renewableMix: {
      labels: ['Solar', 'Wind', 'Hydro', 'Biomass'],
      data: [45, 28, 18, 9]
    },
    energyTrend: {
      labels: dayLabels,
      consumption: generateTrend(280, 30, 20, -0.5),
      renewable: generateTrend(95, 30, 12, 0.8)
    },
    waterUsageByDistrict: districts.map(d => ({
      name: d.name,
      usage: randomFloat(1.2, 3.8, 1),
      change: randomFloat(-8, 12, 1)
    })),
    wasteByType: {
      labels: ['Recyclable', 'Organic', 'General', 'Hazardous', 'E-Waste'],
      data: [32, 28, 25, 8, 7]
    }
  };
}

/* ── Citizen Engagement ── */
export function getEngagementData() {
  const dayLabels = generateDayLabels(30);
  const monthLabels = generateMonthLabels();
  return {
    metrics: {
      satisfactionScore: randomFloat(3.6, 4.4, 1),
      openRequests: randomBetween(145, 280),
      avgResolutionTime: randomFloat(2.2, 5.8, 1),
      digitalAdoption: randomFloat(58, 78, 1),
      feedbackToday: randomBetween(42, 95),
      activePrograms: randomBetween(18, 32)
    },
    satisfactionByService: [
      { name: 'Parks & Recreation', score: randomFloat(3.8, 4.6, 1), responses: randomBetween(820, 1200) },
      { name: 'Public Transit',     score: randomFloat(3.2, 4.0, 1), responses: randomBetween(1500, 2200) },
      { name: 'Road Maintenance',   score: randomFloat(2.8, 3.8, 1), responses: randomBetween(900, 1400) },
      { name: 'Waste Collection',   score: randomFloat(3.5, 4.3, 1), responses: randomBetween(700, 1100) },
      { name: 'Water Services',     score: randomFloat(3.6, 4.4, 1), responses: randomBetween(600, 950) },
      { name: 'Public Safety',      score: randomFloat(3.4, 4.2, 1), responses: randomBetween(1100, 1800) },
      { name: 'Digital Services',   score: randomFloat(3.7, 4.5, 1), responses: randomBetween(500, 850) }
    ],
    requestVolume: {
      labels: dayLabels,
      opened: generateTrend(35, 30, 8, 0.2),
      resolved: generateTrend(32, 30, 7, 0.3)
    },
    sentimentAnalysis: {
      positive: randomBetween(48, 62),
      neutral: randomBetween(22, 32),
      negative: randomBetween(12, 22)
    },
    topIssues: [
      { issue: 'Road pothole repairs', count: randomBetween(35, 65), trend: 'up' },
      { issue: 'Street lighting', count: randomBetween(20, 40), trend: 'down' },
      { issue: 'Park maintenance', count: randomBetween(15, 35), trend: 'neutral' },
      { issue: 'Noise complaints', count: randomBetween(18, 38), trend: 'up' },
      { issue: 'Bike lane requests', count: randomBetween(12, 28), trend: 'up' }
    ],
    monthlyTrend: {
      labels: monthLabels,
      satisfaction: generateSeasonalTrend(3.8, 12, 0.4, 1)
    }
  };
}

import type { QuickPrompt } from '@/types'

export const QUICK_PROMPTS: QuickPrompt[] = [
  {
    label:       'Crop recommendation',
    icon:        '🌾',
    category:    'crop',
    instruction: 'Using ensemble analysis of soil nutrients and climate data, which crop is best suited for this field?',
    input:       'Soil Nutrients:\n  - Nitrogen (N): 40\n  - Phosphorus (P): 50\n  - Potassium (K): 30\n  - Soil pH: 6.5\nWeather Conditions:\n  - Temperature: 25°C\n  - Humidity: 70%\n  - Rainfall: 100 mm',
  },
  {
    label:       'Profit estimate',
    icon:        '💰',
    category:    'profit',
    instruction: 'Estimate farm profit',
    input:       'Crop: Wheat, Area: 2 acres, Farmer type: Small, State: Punjab, Season: Rabi, Seed cost: ₹3000, Fertilizer cost: ₹5000, Labour cost: ₹4000, Expected yield: 30 quintals, Market price: ₹2200 per quintal',
  },
  {
    label:       'Equipment advice',
    icon:        '🚜',
    category:    'equipment',
    instruction: 'Recommend farm equipment',
    input:       'Farm size: 5 acres, Crop: Rice, Budget: ₹2 lakh, Irrigation: Canal',
  },
  {
    label:       'Govt schemes',
    icon:        '🏛️',
    category:    'scheme',
    instruction: 'Suggest government schemes',
    input:       'Farmer type: Marginal, State: Maharashtra, Crop: Sugarcane',
  },
  {
    label:       'Pest control',
    icon:        '🐛',
    category:    'pest',
    instruction: 'How do I control aphids on my cotton crop organically?',
    input:       '',
  },
  {
    label:       'Crop calendar',
    icon:        '📅',
    category:    'calendar',
    instruction: 'Generate crop calendar',
    input:       'Crop: Tomato, Region: Pune District, State: Maharashtra, Climate: Semi-Arid, Soil Type: Black Cotton, Irrigation: Drip',
  },
  {
    label:       'Soil management',
    icon:        '🪱',
    category:    'soil',
    instruction: 'What soil improvement practices should I follow for sandy loam soil growing maize?',
    input:       'Current pH: 5.8, Organic matter: Low, Drainage: Moderate, State: Karnataka',
  },
  {
    label:       'Irrigation plan',
    icon:        '💧',
    category:    'irrigation',
    instruction: 'Design an irrigation schedule for drip irrigation',
    input:       'Crop: Onion, Area: 3 acres, Soil: Sandy loam, Season: Kharif, Water source: Borewell',
  },
]

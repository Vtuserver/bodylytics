// ─── BMI Categories ────────────────────────────────────────────────────────────
export const BMI_CATEGORIES = [
  { label: 'Underweight',      min: 0,    max: 18.5, color: '#3B82F6', bg: '#EFF6FF', text: '#1D4ED8', emoji: '🔵' },
  { label: 'Normal Weight',    min: 18.5, max: 25,   color: '#22C55E', bg: '#F0FDF4', text: '#15803D', emoji: '🟢' },
  { label: 'Overweight',       min: 25,   max: 30,   color: '#F59E0B', bg: '#FFFBEB', text: '#B45309', emoji: '🟡' },
  { label: 'Obesity Class I',  min: 30,   max: 35,   color: '#EF4444', bg: '#FEF2F2', text: '#B91C1C', emoji: '🔴' },
  { label: 'Obesity Class II', min: 35,   max: 40,   color: '#DC2626', bg: '#FEF2F2', text: '#991B1B', emoji: '🔴' },
  { label: 'Obesity Class III',min: 40,   max: 999,  color: '#7F1D1D', bg: '#FEF2F2', text: '#7F1D1D', emoji: '🔴' },
];

export const RECOMMENDATIONS = {
  'Underweight': [
    'Consult a healthcare provider to rule out underlying conditions',
    'Aim for nutrient-dense, calorie-rich foods like nuts, avocados, and whole grains',
    'Include strength training 3x per week to build lean muscle mass',
    'Eat 5–6 smaller meals spread throughout the day',
    'Track your daily caloric intake to maintain a healthy caloric surplus',
  ],
  'Normal Weight': [
    'Maintain your current healthy lifestyle — you are doing great!',
    'Aim for at least 150 minutes of moderate-intensity exercise per week',
    'Focus on a balanced diet rich in whole foods, lean proteins, and vegetables',
    'Schedule regular annual health check-ups to monitor key vitals',
    'Stay well-hydrated — target 8 glasses (2 litres) of water daily',
  ],
  'Overweight': [
    'Create a moderate caloric deficit of 300–500 kcal per day through diet and exercise',
    'Increase cardiovascular activity to 4–5 sessions per week (walking, cycling, swimming)',
    'Prioritise whole grains, lean proteins, and plenty of vegetables in every meal',
    'Reduce intake of processed foods, added sugars, and saturated fats',
    'Consider working with a registered dietitian for a personalised plan',
  ],
  'Obesity Class I': [
    'Speak with your doctor about a structured, medically supervised weight-loss plan',
    'Aim for a realistic 5–10% body weight reduction over the next 6 months',
    'Combine aerobic exercise with strength training for optimal fat loss',
    'Monitor blood pressure, blood sugar, and cholesterol levels regularly',
    'Focus on sustainable lifestyle habits rather than short-term crash diets',
  ],
  'Obesity Class II': [
    'Medical supervision is strongly recommended — book an appointment today',
    'Discuss potential medication-assisted weight loss options with your doctor',
    'Start with low-impact exercises such as swimming, walking, or cycling',
    'Screen for metabolic conditions including type 2 diabetes and hypertension',
    'Consider joining a behavioural therapy programme or a structured support group',
  ],
  'Obesity Class III': [
    'Immediate medical consultation is strongly advised — please see a doctor',
    'Discuss your eligibility for bariatric surgery with a qualified specialist',
    'Enrol in a comprehensive, multidisciplinary weight management programme',
    'Monitor closely for complications such as sleep apnoea and joint problems',
    'Mental health support is a critical and equally important part of your treatment',
  ],
};

export const INTERPRETATIONS = {
  'Underweight':      'Your BMI suggests you may be underweight. This can affect immune function, bone density, and energy levels. A healthcare provider can help identify the cause and create a healthy plan.',
  'Normal Weight':    'Your BMI falls in the healthy range. Excellent! Keep maintaining your balanced lifestyle, regular physical activity, and nutritious diet to stay here.',
  'Overweight':       'Your BMI is slightly above the healthy range. Small, consistent changes — such as increasing daily steps and reducing processed food — can make a big difference over time.',
  'Obesity Class I':  'Your BMI indicates obesity. This is associated with increased risk of heart disease, type 2 diabetes, and sleep apnoea. Working with a healthcare provider on a weight management plan is important.',
  'Obesity Class II': 'Your BMI indicates moderate obesity. Health risks at this level are significant. Medical guidance is strongly recommended to address potential complications and start a treatment plan.',
  'Obesity Class III':'Your BMI indicates severe obesity. This carries serious health risks. Please consult a healthcare professional as soon as possible to discuss available treatment options.',
};

export const getBMICategory = (bmi) =>
  BMI_CATEGORIES.find((c) => bmi >= c.min && bmi < c.max) || BMI_CATEGORIES[BMI_CATEGORIES.length - 1];

export const calculateBMI = ({ weight, weightUnit, height, heightUnit, heightFt, heightIn }) => {
  const weightKg = weightUnit === 'lbs' ? parseFloat(weight) * 0.453592 : parseFloat(weight);
  let heightM;
  if (heightUnit === 'ft') {
    const totalInches = parseFloat(heightFt || 0) * 12 + parseFloat(heightIn || 0);
    heightM = totalInches * 0.0254;
  } else {
    heightM = parseFloat(height) / 100;
  }
  if (!weightKg || !heightM || isNaN(weightKg) || isNaN(heightM) || heightM <= 0) return null;
  return parseFloat((weightKg / (heightM * heightM)).toFixed(1));
};

export const formatHeight = ({ heightUnit, height, heightFt, heightIn }) =>
  heightUnit === 'ft' ? `${heightFt || 0}ft ${heightIn || 0}in` : `${height} cm`;

export const bmiToAngle = (bmi) => Math.min(180, Math.max(0, ((bmi - 10) / 35) * 180));

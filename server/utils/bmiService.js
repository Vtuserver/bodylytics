const CATEGORIES = [
  { label: 'Underweight',      min: 0,  max: 18.5, recommendations: ['Consult a healthcare provider to rule out underlying conditions','Aim for nutrient-dense calorie-rich foods','Include strength training 3x per week','Eat 5-6 smaller meals per day','Track caloric intake to maintain a surplus'] },
  { label: 'Normal Weight',    min: 18.5, max: 25, recommendations: ['Maintain your current healthy lifestyle','Aim for 150+ minutes of moderate exercise per week','Focus on a balanced whole-food diet','Schedule regular annual health check-ups','Stay hydrated - 8 glasses of water daily'] },
  { label: 'Overweight',       min: 25, max: 30,   recommendations: ['Create a 300-500 kcal daily deficit','Increase cardio to 4-5 sessions per week','Prioritise lean proteins and vegetables','Reduce processed foods and added sugars','Work with a registered dietitian'] },
  { label: 'Obesity Class I',  min: 30, max: 35,   recommendations: ['Speak with your doctor about a weight-loss plan','Aim for 5-10% body weight reduction in 6 months','Combine aerobic and strength training','Monitor blood pressure and cholesterol regularly','Focus on sustainable lifestyle changes'] },
  { label: 'Obesity Class II', min: 35, max: 40,   recommendations: ['Medical supervision is strongly recommended','Discuss medication-assisted weight loss with your doctor','Start with low-impact exercise like swimming','Screen for diabetes and hypertension','Consider behavioural therapy or support groups'] },
  { label: 'Obesity Class III',min: 40, max: Infinity, recommendations: ['Immediate medical consultation is advised','Discuss bariatric surgery eligibility with a specialist','Enrol in a multidisciplinary weight management programme','Monitor for sleep apnoea and joint complications','Mental health support is a critical part of treatment'] },
];

exports.getCategory = (bmi) => CATEGORIES.find((c) => bmi >= c.min && bmi < c.max) || CATEGORIES[CATEGORIES.length - 1];

exports.calculate = (weightKg, heightCm) => {
  const hm  = heightCm / 100;
  const bmi = parseFloat((weightKg / (hm * hm)).toFixed(1));
  const cat = exports.getCategory(bmi);
  return { bmi, category: cat.label, recommendations: cat.recommendations };
};

exports.lbsToKg = (lbs) => parseFloat((lbs * 0.453592).toFixed(2));
exports.ftInToCm = (ft, inches = 0) => parseFloat(((ft * 12 + inches) * 2.54).toFixed(1));

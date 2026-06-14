const BMIRecord  = require('../models/BMIRecord');
const bmiService = require('../utils/bmiService');

exports.calculate = async (req, res, next) => {
  try {
    let { weight, weightUnit, height, heightUnit, heightFt, heightIn, age, gender, notes } = req.body;
    const weightKg = weightUnit === 'lbs' ? bmiService.lbsToKg(weight) : parseFloat(weight);
    const heightCm = heightUnit === 'ft'  ? bmiService.ftInToCm(parseFloat(heightFt||0), parseFloat(heightIn||0)) : parseFloat(height);
    const { bmi, category, recommendations } = bmiService.calculate(weightKg, heightCm);
    const record = await BMIRecord.create({ userId: req.user._id, weight: weightKg, weightUnit: 'kg', height: heightCm, heightUnit: 'cm', age, gender, bmi, category, recommendations, notes });
    res.status(201).json({ success: true, data: { id: record._id, bmi: record.bmi, category: record.category, recommendations: record.recommendations, createdAt: record.createdAt } });
  } catch (err) { next(err); }
};

exports.getHistory = async (req, res, next) => {
  try {
    const page  = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(50, parseInt(req.query.limit) || 20);
    const [records, total] = await Promise.all([
      BMIRecord.find({ userId: req.user._id }).sort({ createdAt: -1 }).skip((page-1)*limit).limit(limit),
      BMIRecord.countDocuments({ userId: req.user._id }),
    ]);
    res.json({ success: true, data: records, pagination: { page, limit, total, pages: Math.ceil(total/limit) } });
  } catch (err) { next(err); }
};

exports.getOne = async (req, res, next) => {
  try {
    const record = await BMIRecord.findOne({ _id: req.params.id, userId: req.user._id });
    if (!record) return res.status(404).json({ success: false, message: 'Record not found.' });
    res.json({ success: true, data: record });
  } catch (err) { next(err); }
};

exports.deleteOne = async (req, res, next) => {
  try {
    const record = await BMIRecord.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    if (!record) return res.status(404).json({ success: false, message: 'Record not found.' });
    res.json({ success: true, message: 'Record deleted.' });
  } catch (err) { next(err); }
};

exports.clearHistory = async (req, res, next) => {
  try {
    const { deletedCount } = await BMIRecord.deleteMany({ userId: req.user._id });
    res.json({ success: true, message: `${deletedCount} records deleted.` });
  } catch (err) { next(err); }
};

exports.getStats = async (req, res, next) => {
  try {
    const records = await BMIRecord.find({ userId: req.user._id }).sort({ createdAt: 1 });
    if (!records.length) return res.json({ success: true, data: { totalRecords: 0 } });
    const bmis = records.map((r) => r.bmi);
    const latest = records[records.length - 1];
    const monthly = {};
    records.forEach((r) => { const k = new Date(r.createdAt).toISOString().slice(0,7); if (!monthly[k]) monthly[k]=[]; monthly[k].push(r.bmi); });
    res.json({ success: true, data: {
      totalRecords: records.length,
      latestBMI: latest.bmi, latestCategory: latest.category,
      averageBMI: +(bmis.reduce((a,b)=>a+b,0)/bmis.length).toFixed(1),
      minBMI: Math.min(...bmis), maxBMI: Math.max(...bmis),
      bmiChange: +(latest.bmi - records[0].bmi).toFixed(1),
      monthlyAverages: Object.entries(monthly).map(([month,vals])=>({ month, avgBMI: +(vals.reduce((a,b)=>a+b,0)/vals.length).toFixed(1) })),
    }});
  } catch (err) { next(err); }
};

exports.exportCSV = async (req, res, next) => {
  try {
    const records = await BMIRecord.find({ userId: req.user._id }).sort({ createdAt: -1 });
    const header  = 'Date,Weight (kg),Height (cm),BMI,Category,Notes\n';
    const rows    = records.map((r) => `"${r.createdAt.toISOString()}","${r.weight}","${r.height}","${r.bmi}","${r.category}","${r.notes||''}"`).join('\n');
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=bodylytics-history.csv');
    res.send(header + rows);
  } catch (err) { next(err); }
};

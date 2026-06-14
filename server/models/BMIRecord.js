const mongoose = require('mongoose');

const schema = new mongoose.Schema({
  userId:   { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  weight:   { type: Number, required: true },
  weightUnit: { type: String, enum: ['kg','lbs'], default: 'kg' },
  height:   { type: Number, required: true },
  heightUnit: { type: String, enum: ['cm','ft'], default: 'cm' },
  age:      Number,
  gender:   String,
  bmi:      { type: Number, required: true },
  category: { type: String, enum: ['Underweight','Normal Weight','Overweight','Obesity Class I','Obesity Class II','Obesity Class III'], required: true },
  recommendations: [String],
  notes:    { type: String, maxlength: 500 },
}, { timestamps: true });

schema.index({ userId: 1, createdAt: -1 });
module.exports = mongoose.model('BMIRecord', schema);

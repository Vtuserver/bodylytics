const User = require('../models/User');

exports.register = async (req, res, next) => {
  try {
    const { name, email, password, age, gender } = req.body;
    if (await User.findOne({ email }))
      return res.status(400).json({ success: false, message: 'Email already registered.' });
    const user  = await User.create({ name, email, password, age, gender });
    const token = user.generateToken();
    res.status(201).json({ success: true, message: 'Account created!', token, user: { id: user._id, name: user.name, email: user.email } });
  } catch (err) { next(err); }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select('+password');
    if (!user || !(await user.comparePassword(password)))
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    user.lastLogin = new Date();
    await user.save({ validateBeforeSave: false });
    const token = user.generateToken();
    res.json({ success: true, token, user: { id: user._id, name: user.name, email: user.email, age: user.age, gender: user.gender } });
  } catch (err) { next(err); }
};

exports.getMe = (req, res) => res.json({ success: true, user: req.user });

exports.updateProfile = async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(req.user._id, { name: req.body.name, age: req.body.age, gender: req.body.gender }, { new: true, runValidators: true });
    res.json({ success: true, user });
  } catch (err) { next(err); }
};

exports.forgotPassword = async (req, res, next) => {
  try {
    const user = await User.findOne({ email: req.body.email });
    if (!user) return res.json({ success: true, message: 'If that email exists, a reset link was sent.' });
    const token = user.generateResetToken();
    await user.save({ validateBeforeSave: false });
    // In production: send email with token
    console.log(`Password reset token for ${user.email}: ${token}`);
    res.json({ success: true, message: 'Password reset email sent.' });
  } catch (err) { next(err); }
};

exports.resetPassword = async (req, res, next) => {
  try {
    const crypto = require('crypto');
    const hashed = crypto.createHash('sha256').update(req.params.token).digest('hex');
    const user = await User.findOne({ resetPasswordToken: hashed, resetPasswordExpire: { $gt: Date.now() } });
    if (!user) return res.status(400).json({ success: false, message: 'Invalid or expired token.' });
    user.password = req.body.password;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;
    await user.save();
    res.json({ success: true, message: 'Password reset successful.', token: user.generateToken() });
  } catch (err) { next(err); }
};

const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema({
    username: {type: String, required: true, unique: true},
    email: {type: String, required: true, unique: true},
    password: {type: String, required: true}
});

//Hash password before saving user
userSchema.pre('save', async function(next) {
    if (!this.isModified('password')) return;
    this.password = await bcrypt.hash(this.password, 10);
});

//Compare password method
userSchema.methods.comparePassword = async function(candidate){
    return bcrypt.compare(candidate, this.password);
};

module.exports = mongoose.model('User', userSchema);
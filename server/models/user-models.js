const mongoose = require("mongoose");
const { Schema } = mongoose;
const bycrpt = require("bcrypt");

const userSchema = new Schema({
  username: {
    type: String,
    required: true,
    minlength: 3,
    maxlength: 25,
  },
  email: {
    type: String,
    required: true,
    minlength: 6,
    maxlength: 50,
  },
  password: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    enum: ["Customer", "Supplyer"],
    required: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
});

//instance methods
userSchema.methods.isCustomer = function () {
  return this.role == "Customer";
};
userSchema.methods.isSupplyer = function () {
  return this.role == "Supplyer";
};

//パスワード認証
userSchema.methods.comparePassword = async function (password, cb) {
  let result;
  try {
    result = await bycrpt.compare(password, this.password);
    return cb(null, result);
  } catch (e) {
    return cb(e, result);
  }
};

//mongoose midleware
//新規・パスワード変更時、パスワードをハッシュ化処理する
userSchema.pre("save", async function (next) {
  //thisはmongoDB内のdocument
  if (this.isNew || this.isModified("password")) {
    const hashValue = await bycrpt.hash(this.password, 10);
    this.password = hashValue;
  }
  next();
});

module.exports = mongoose.model("User", userSchema);

const mongoose = require("mongoose");
const { Schema } = mongoose;

const menuSchema = new Schema({
  id: {
    type: String,
  },
  tittle: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  supplyer: {
    type: mongoose.Schema.Types.ObjectId, //primary key
    ref: "User",
  },
  customer: {
    type: [String],
    default: [],
  },
  date: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("menu", menuSchema);

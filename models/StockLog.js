// Stock Log Model (For Stock Tracking History)
const mongoose = require('mongoose');

const stockLogSchema = new mongoose.Schema({
    product:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Product',
        required:true
    },
    chnageType:{
        type:String,
        enum:['IN','OUT']
    },
    quantityChanged: Number,
    previousQuantity: Number,
    newQuantity: Number
},{timestamps:true})

module.exports = mongoose.model('StockLog',stockLogSchema);
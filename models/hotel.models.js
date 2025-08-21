const mongoose = require("mongoose");
const HotelSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    category: [String],
    location: {
        type: String,
        required: true,
    },
    rating: {
        type: String,
        min: 0,
        max: 5,
        default: 0,
    },
    reviews: [String],
    website: String,
    phoneNumber: {
        type: String,
        required: true,
    },
    checkInTime: {
        type: String,
        required: true,
    },
    checkOutTime: {
        type: String,
        required: true,
    },
    amenities: [String],
    priceRange: {
        type: String,
    },
    reservationsNeeded: {
        type: Boolean,
        default: false
    },
    isParkingAvailable: {
        type: Boolean,
        default: false,
    },
    isWifiAvailable: {
        type: Boolean,
        default: false
    },
    isPoolAvailable:{
        type: Boolean,
        default: false
    },
    isSpaAvailable: {
        type: Boolean,
        default: false,
    },
    isRestaurantAvailable: {
        type: Boolean,
        default: false,
    },
    photos: [String],
},

{
    timestamps: true
})

const Hotel = mongoose.model("Hotel", HotelSchema);
module.exports = Hotel;
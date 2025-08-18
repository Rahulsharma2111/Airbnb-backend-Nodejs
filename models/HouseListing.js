const mongoose = require('mongoose');

const houseListing = new mongoose.Schema(
    // {
    //     hostId: ObjectId,
    //     title: String,
    //     description: String,
    //     address: {
    //         line1, line2, city, state, country, postcode
    //     },
    //     location: { coordinates: [lng, lat] },
    //     photos: [String],      // ["img1.jpg", "img2.jpg"]
    //     amenities: [String],      //["wifi", "ac", "parking"]
    //     houseRules: [String],
    //     capacity: { guests: Number, bedrooms: Number, beds: Number, baths: Number },
    //     pricing: {
    //         basePerNight: Number,
    //         currency: "INR",
    //         cleaningFee: Number,
    //         weeklyDiscountPct: Number,
    //         monthlyDiscountPct: Number
    //     },
    //     status: "draft" | "active" | "blocked",
    //     "availableDates": [Date],       //["2025-08-20", "2025-08-25"]
    //     averageRating: Number,               // ["img1.jpg", "img2.jpg"]
    //     reviewsCount: Number,
    //     createdAt: {
    //         type: Date
    //     },
    //     updateAt: {
    //         type: Date
    //     },
    //     deletedAt: {
    //         type: Date
    //     }
    // }, { strict: true }

    {
        hostId: {
            //   type: mongoose.Schema.Types.ObjectId,
            //   ref: "User", // reference to Users collection
            type: String,
            required: true
        },
        title: {
            type: String,
            required: true
        },
        description: String,

        address: {
            line1: { type: String, required: true },
            line2: { type: String },
            city: { type: String, required: true },
            state: { type: String },
            country: { type: String, required: true },
            postcode: { type: String, required: true }
        },

        // GeoJSON location format
        // location: {
        //     type: {
        //         type: String,
        //         enum: ["Point"],
        //         default: "Point"
        //     },
        //     coordinates: {
        //         type: [Number], // [lng, lat]
        //         required: true
        //     }
        // },

        photos: [String],       // ["img1.jpg", "img2.jpg"]
        amenities: [String],    // ["wifi", "ac", "parking"]
        houseRules: [String],

        capacity: {
            guests: { type: Number, default: 1 },
            bedrooms: { type: Number, default: 1 },
            beds: { type: Number, default: 1 },
            baths: { type: Number, default: 1 }
        },

        pricing: {
            basePerNight: { type: Number, required: true },
            currency: { type: String, default: "INR" },
            cleaningFee: { type: Number, default: 0 },
            weeklyDiscountPct: { type: Number, default: 0 },
            monthlyDiscountPct: { type: Number, default: 0 }
        },

        status: {
            type: String,
            enum: ["draft", "active", "blocked"],
            default: "draft"
        },

        availableDates: [Date], // e.g. ["2025-08-20", "2025-08-25"]

        averageRating: { type: Number, default: 0 },
        reviewsCount: { type: Number, default: 0 },

        createdAt: { type: Date, default: Date.now },
        updateAt: { type: Date },
        deletedAt: { type: Date }
    },
    { strict: true }
);

// houseListingSchema.index({ location: "2dsphere" });
module.exports = mongoose.model("houselisting", houseListing);
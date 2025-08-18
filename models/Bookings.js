const mongoose = require("mongoose");

const booking = new mongoose.Schema(
    {

        listingId: ObjectId,
        hostId: ObjectId,
        guestId: ObjectId,
        checkIn: Date,
        checkOut: Date,
        nights: Number,
        guestsCount: Number,
        pricing: {
            nightly: Number, 
            cleaningFee: Number, 
            discounts: Number, 
            taxes: Number,
            total: Number, 
            currency: "INR"
        },
        status: "pending" | "confirmed" | "cancelled" | "expired" | "refunded",
        payment: {
            provider: "razorpay" | "stripe" | "paypal",
            intentId: String, chargeId: String,
            status: "requires_payment" | "succeeded" | "refunded"
        },
        createdAt, updatedAt, deleteAt
    }
)

module.exports=mongoose.model("booking",booking);
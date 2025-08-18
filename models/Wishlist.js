const mongoose = require('mongoose');

const wishlist = new mongoose.Schema({
 
    userId: ObjectId,
    name: String,
    items: [{
        listingId: ObjectId,
        addedAt: Date
    }]
}
    // Indexes
    // { userId: 1 }
)
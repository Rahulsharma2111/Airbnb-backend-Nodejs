const mongoose=require('mongoose');

const review=new mongoose.Schema(
    {
  _id: ObjectId,
  listingId: ObjectId,
  bookingId: ObjectId,
  authorId: ObjectId,        // guest id
  rating: Number,            
  comment: String,
  createdAt,
  updatedAt,
  deleteAt
}

)
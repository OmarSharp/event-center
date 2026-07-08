import mongoose, { Schema, Document, Model, Types } from 'mongoose';

/**
 * Interface representing a Booking document in MongoDB.
 */
export interface IBooking extends Document {
  eventId: Types.ObjectId;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Mongoose schema for the Booking model.
 */
const BookingSchema = new Schema<IBooking>(
  {
    eventId: { 
      type: Schema.Types.ObjectId, 
      ref: 'Event', 
      required: [true, 'Event ID is required'],
      index: true 
    },
    email: { 
      type: String, 
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Please use a valid email address'] 
    },
  },
  { timestamps: true }
);

/**
 * Pre-save hook to verify that the referenced Event exists before creating a booking.
 */
BookingSchema.pre<IBooking>('save', async function () {
  // Access the Event model from the mongoose instance to avoid potential circular dependency issues.
  const EventModel = mongoose.models.Event || mongoose.model('Event');
  
  // Check if the event with the given ID exists.
  const eventExists = await EventModel.exists({ _id: this.eventId });
  
  if (!eventExists) {
    throw new Error('The referenced event does not exist.');
  }
});

// Compile and export the Booking model, using an existing model if available for hot-reloading support.
const Booking: Model<IBooking> = mongoose.models.Booking || mongoose.model<IBooking>('Booking', BookingSchema);

export default Booking;

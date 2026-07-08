import mongoose, { Schema, Document, Model } from 'mongoose';

/**
 * Interface representing an Event document in MongoDB.
 */
export interface IEvent extends Document {
  title: string;
  slug: string;
  description: string;
  overview: string;
  image: string;
  venue: string;
  location: string;
  date: string;
  time: string;
  mode: string;
  audience: string;
  agenda: string[];
  organizer: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Mongoose schema for the Event model.
 */
const EventSchema = new Schema<IEvent>(
  {
    title: { type: String, required: [true, 'Title is required'], trim: true },
    slug: { type: String, unique: true, index: true },
    description: { type: String, required: [true, 'Description is required'], trim: true },
    overview: { type: String, required: [true, 'Overview is required'], trim: true },
    image: { type: String, required: [true, 'Image URL is required'], trim: true },
    venue: { type: String, required: [true, 'Venue is required'], trim: true },
    location: { type: String, required: [true, 'Location is required'], trim: true },
    date: { type: String, required: [true, 'Date is required'], trim: true },
    time: { type: String, required: [true, 'Time is required'], trim: true },
    mode: { type: String, required: [true, 'Mode is required'], trim: true },
    audience: { type: String, required: [true, 'Audience is required'], trim: true },
    agenda: { type: [String], required: [true, 'Agenda is required'] },
    organizer: { type: String, required: [true, 'Organizer is required'], trim: true },
    tags: { type: [String], required: [true, 'Tags are required'] },
  },
  { 
    timestamps: true,
    // Ensure that required fields are non-empty strings
    validateBeforeSave: true 
  }
);

/**
 * Pre-save hook to handle slug generation, date normalization, and time consistency.
 */
EventSchema.pre<IEvent>('save', async function () {
  // Generate a URL-friendly slug from the title if it has changed
  if (this.isModified('title')) {
    this.slug = this.title
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '') // Remove special characters
      .replace(/[\s_-]+/g, '-')  // Replace spaces and underscores with hyphens
      .replace(/^-+|-+$/g, '');  // Remove leading and trailing hyphens
  }

  // Validate and normalize date to ISO format
  if (this.isModified('date')) {
    const parsedDate = new Date(this.date);
    if (isNaN(parsedDate.getTime())) {
      throw new Error('Invalid date format. Please provide a valid date string.');
    }
    this.date = parsedDate.toISOString();
  }

  // Ensure time is stored in a consistent trimmed format
  if (this.isModified('time')) {
    this.time = this.time.trim();
  }
});

// Compile and export the Event model, or use the existing one if already compiled (for HMR)
const Event: Model<IEvent> = mongoose.models.Event || mongoose.model<IEvent>('Event', EventSchema);

export default Event;

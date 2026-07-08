import mongoose from 'mongoose';

/** 
 * MongoDB connection URI from environment variables.
 * Make sure to define MONGODB_URI in your .env file.
 */
const MONGODB_URI = process.env.MONGODB_URI as string;

if (!MONGODB_URI) {
  throw new Error(
    'Please define the MONGODB_URI environment variable inside .env'
  );
}

/**
 * Global is used here to maintain a cached connection across hot reloads
 * in development. This prevents connections from growing exponentially
 * during API Route usage or Server Component re-renders.
 */
interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

/**
 * Augment the global scope to include the mongoose cache.
 * This is necessary for TypeScript to recognize the global.mongoose property.
 */
declare global {
  // eslint-disable-next-line no-var
  var mongoose: MongooseCache | undefined;
}

/**
 * Get the cached connection from the global object.
 * In production, this will still work, but global variables are not 
 * persisted across requests in the same way as in development HMR.
 */
let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

/**
 * Establishes a connection to MongoDB using Mongoose and returns the connection instance.
 * The connection is cached to optimize performance and resource usage.
 * 
 * @returns {Promise<typeof mongoose>} The Mongoose connection instance.
 */
async function dbConnect(): Promise<typeof mongoose> {
  // If a connection is already established, return it immediately.
  if (cached!.conn) {
    return cached!.conn;
  }

  // If a connection attempt is already in progress, wait for it.
  if (!cached!.promise) {
    const opts = {
      bufferCommands: false,
    };

    // Initialize the connection promise.
    cached!.promise = mongoose.connect(MONGODB_URI, opts).then((mongooseInstance) => {
      console.log('Connected to MongoDB successfully');
      return mongooseInstance;
    });
  }

  try {
    // Await the connection promise and cache the result.
    cached!.conn = await cached!.promise;
  } catch (e) {
    // If the connection fails, clear the promise so the next attempt can retry.
    cached!.promise = null;
    console.error('Error connecting to MongoDB:', e);
    throw e;
  }

  return cached!.conn;
}

export default dbConnect;

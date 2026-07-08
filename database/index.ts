/**
 * This file serves as the central export point for all database models.
 * Importing from this file ensures that models are registered with Mongoose 
 * and provides a clean interface for use throughout the application.
 */

import Event from './event.model';
import Booking from './booking.model';

export { Event, Booking };

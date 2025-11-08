import { Booking } from '../types/index';
import Database from '../database/index.json';
import { Event } from '../types/index';

export class BookingService {
    private bookingDB: Booking[];
    private eventDB: Event[];
    constructor(){
        this.bookingDB = Database.bookings;
        this.eventDB = Database.events;
    }

    async reserve(event_id: number, user_id: string) {
        await this._checkAvailable(event_id, user_id);
        const booking: Booking = {
            id: this.bookingDB.length + 1,
            event_id: event_id,
            user_id: user_id,
            created_at: new Date()
        };
        this.bookingDB.push(booking);
        return {
            message: 'Booking created successfully',
            booking: {
                id: booking.id,
                event_id: booking.event_id,
                user_id: booking.user_id,
                created_at: booking.created_at
            }
        };
    }

    async _checkAvailable(event_id: number, user_id: string) {
        const booking = this.bookingDB.find((booking) => booking.event_id === event_id && booking.user_id === user_id);
        if (booking) {
            throw new Error('You are already booked for this event');
        }
        const event = this.eventDB.find((event) => event.id === event_id);
        if (!event) {
            throw new Error('Event not found');
        }
        if (event.total_seats <= this.bookingDB.filter((booking) => booking.event_id === event_id).length) {
            throw new Error('No available seats for this event');
        }
    }
}

export const bookingService = new BookingService();

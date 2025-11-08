import { Booking, Event } from '../types/index';

// Mock the database module
const mockBookings: Booking[] = [];
const mockEvents: Event[] = [
    {
        id: 1,
        name: 'happy new year',
        total_seats: 5
    },
    {
        id: 2,
        name: 'happy christmas',
        total_seats: 5
    }
];

jest.mock('../database/index.json', () => ({
    bookings: mockBookings,
    events: mockEvents
}), { virtual: true });

// Import after mocking
import { BookingService } from './booking.service';

describe('BookingService', () => {
    let bookingService: BookingService;

    beforeEach(() => {
        // Clear bookings before each test
        mockBookings.length = 0;
        // Reset events
        mockEvents.length = 0;
        mockEvents.push(
            {
                id: 1,
                name: 'happy new year',
                total_seats: 5
            },
            {
                id: 2,
                name: 'happy christmas',
                total_seats: 5
            }
        );

        // Create a new instance for each test
        bookingService = new BookingService();
    });

    describe('reserve', () => {
        it('should successfully create a booking when event exists and has available seats', async () => {
            const eventId = 1;
            const userId = 'user123';

            const result = await bookingService.reserve(eventId, userId);

            expect(result.message).toBe('Booking created successfully');
            expect(result.booking).toMatchObject({
                id: 1,
                event_id: eventId,
                user_id: userId
            });
            expect(result.booking.created_at).toBeInstanceOf(Date);
        });

        it('should increment booking id for multiple bookings', async () => {
            const eventId = 1;
            const userId1 = 'user123';
            const userId2 = 'user456';

            const result1 = await bookingService.reserve(eventId, userId1);
            const result2 = await bookingService.reserve(eventId, userId2);

            expect(result1.booking.id).toBe(1);
            expect(result2.booking.id).toBe(2);
        });

        it('should throw error when user is already booked for the event', async () => {
            const eventId = 1;
            const userId = 'user123';

            // First booking should succeed
            await bookingService.reserve(eventId, userId);

            // Second booking for same user and event should fail
            await expect(bookingService.reserve(eventId, userId)).rejects.toThrow(
                'You are already booked for this event'
            );
        });

        it('should throw error when event does not exist', async () => {
            const eventId = 999;
            const userId = 'user123';

            await expect(bookingService.reserve(eventId, userId)).rejects.toThrow(
                'Event not found'
            );
        });

        it('should throw error when event has no available seats', async () => {
            const eventId = 1;
            const totalSeats = 2;

            // Set event with limited seats
            mockEvents.length = 0;
            mockEvents.push({ id: 1, name: 'test event', total_seats: totalSeats });
            bookingService = new BookingService();

            // Fill all available seats
            for (let i = 0; i < totalSeats; i++) {
                mockBookings.push({
                    id: i + 1,
                    event_id: eventId,
                    user_id: `user${i}`,
                    created_at: new Date()
                });
            }

            // Next booking should fail
            await expect(bookingService.reserve(eventId, 'newuser')).rejects.toThrow(
                'No available seats for this event'
            );
        });

        it('should allow different users to book the same event', async () => {
            const eventId = 1;
            const userId1 = 'user123';
            const userId2 = 'user456';

            const result1 = await bookingService.reserve(eventId, userId1);
            const result2 = await bookingService.reserve(eventId, userId2);

            expect(result1.booking.user_id).toBe(userId1);
            expect(result2.booking.user_id).toBe(userId2);
            expect(result1.booking.event_id).toBe(eventId);
            expect(result2.booking.event_id).toBe(eventId);
        });
    });

});


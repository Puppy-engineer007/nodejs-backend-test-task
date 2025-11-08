import { bookingService } from '../service/booking.service';

class BookingController {
    async reserve(event_id: number, user_id: string) {
        return await bookingService.reserve(event_id, user_id);
    }
}

export default new BookingController();
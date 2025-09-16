import { AppointmentBooking } from '../AppointmentBooking';

export default function AppointmentBookingExample() {
  return (
    <div className="p-4">
      <AppointmentBooking
        onBookingComplete={(details) => console.log('Booking completed:', details)}
      />
    </div>
  );
}
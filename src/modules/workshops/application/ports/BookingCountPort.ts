export interface BookingCountPort { countBookings(workshopId: number): Promise<number>; }

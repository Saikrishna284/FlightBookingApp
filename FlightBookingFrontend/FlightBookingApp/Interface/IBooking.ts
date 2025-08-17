export interface Passenger {
    name: string;
    age: number;
  }
  
  export interface Booking {
    userID: number;
    flightID: string;
    class: 'Economy' | 'Business' | 'First Class';
    noOfTickets: number;
    passengers: Passenger[];
    payment?: {
      paymentMethod: 'UPI' | 'Credit Card' | 'Net Banking';
      paymentStatus: 'Paid' | 'Pending' | 'Refund';
    };
  }
  
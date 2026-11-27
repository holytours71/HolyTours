// Edit this file to change vehicles, prices, destinations and text.
// To show a real photo, add `img: "/cars/dzire.jpg"` (put the image in /public/cars).

export const CONTACT = { phone: "+91 00000 00000", email: "hello@holy.example", city: "Nagpur, Maharashtra" };

export const VEHICLES = [
  { n: "Swift Dzire", c: "Cars", s: 4, t: "Sedan", r: 11 },
  { n: "Honda Amaze", c: "Cars", s: 4, t: "Sedan", r: 12 },
  { n: "Maruti Ertiga", c: "SUVs and MPVs", s: 6, t: "MPV", r: 14 },
  { n: "Toyota Innova Crysta", c: "SUVs and MPVs", s: 7, t: "MPV", r: 18 },
  { n: "Toyota Fortuner", c: "SUVs and MPVs", s: 6, t: "SUV", r: 26 },
  { n: "Tempo Traveller", c: "Vans and buses", s: 12, t: "Van", r: 24 },
  { n: "Force Urbania", c: "Vans and buses", s: 14, t: "Luxury van", r: 30 },
  { n: "Mini bus 25 seater", c: "Vans and buses", s: 25, t: "Bus", r: 42 },
  { n: "Coach 45 seater", c: "Vans and buses", s: 45, t: "Bus", r: 58 },
];
export const CATEGORIES = ["All", "Cars", "SUVs and MPVs", "Vans and buses"];

export const DESTINATIONS = [
  ["Pench", "Tiger reserve", 3200], ["Tadoba", "Safari weekend", 4800],
  ["Kanha", "Forest stay", 7200], ["Jabalpur", "Marble Rocks", 6800],
  ["Ujjain", "Temple trip", 11500], ["Omkareshwar", "Pilgrimage", 12500],
  ["Chikhaldara", "Hill station", 5600], ["Shirdi", "Pilgrimage", 12000],
];

export const TRIPS = ["Outstation one-way", "Outstation round trip", "Airport transfer", "Local rental"];

export const SERVICES = [
  ["Outstation cabs", "One-way and round trips to cities, forests and temples."],
  ["Airport transfers", "Pick-up and drop at Nagpur airport, any hour."],
  ["Tempo Traveller and vans", "Comfortable group travel for families and tours."],
  ["Bus rental", "Mini and full-size coaches for large groups."],
  ["Local city rental", "Car with driver by the hour or for the full day."],
  ["Corporate travel", "Monthly vehicles and staff transport for companies."],
  ["School and college trips", "Safe, supervised transport for picnics and tours."],
  ["Weddings and events", "Bridal cars, guest vehicles and full fleets."],
];

export const EVENTS = [
  ["Wedding transport", "Decorated bridal cars and guest vehicles on a fixed schedule."],
  ["Baraat and guest coaches", "Buses and vans to move families between venues."],
  ["Conferences and meets", "Shuttles and executive cars for delegates and speakers."],
  ["Large fleet management", "Dozens of vehicles with a dedicated on-ground coordinator."],
];

export const WHY = [
  ["Transparent fares", "Clear written quote before you pay."],
  ["Verified chauffeurs", "Experienced, punctual and courteous."],
  ["Well-kept vehicles", "Cleaned and checked before every trip."],
  ["24/7 trip desk", "Call or WhatsApp any time during your trip."],
];

export const FAQS = [
  ["Are your vehicles commercially registered and insured?", "Yes. All vehicles are commercially registered with valid permits, fitness certificates and passenger insurance."],
  ["Do I need to pay in advance?", "A small advance confirms your booking, and the balance is paid before or during the trip. Exact terms are shared in your written quote."],
  ["Are tolls and permits included in the fare?", "Quotes cover the vehicle and driver. Tolls, state permits and parking are charged at actuals unless your quote says otherwise."],
  ["What is your cancellation policy?", "Cancel well ahead of pick-up for a refund of your advance. Late cancellations may be charged. Full details come with every quote."],
];

export const SERVICE_OPTIONS = ["Outstation cab", "Airport transfer", "Local car rental", "Tempo Traveller or van", "Bus rental", "Wedding transport", "Event fleet", "Corporate or staff transport", "School or college trip"];

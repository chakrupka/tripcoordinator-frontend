import flightLib from '../libraries/flight_utils';
import FlightsApi from '../services/flights';

const createFlightSlice = (set, get) => ({
  flightPaths: [],
  sortedFlightEvents: [],
  fetchFlightPaths: async (tripMembers) => {
    console.log('fetching flights...');
    try {
      const mappedFlights = await Promise.all(
        tripMembers.flatMap((member) => {
          if (!member.flights) {
            console.warn(
              `⚠️ Warning: No flight data for member ${member.profile._id}`,
            );
            return [];
          }

          const color = flightLib.getColorForUser(member.profile._id);
          const flights = [
            ...member.flights.departure,
            ...member.flights.arrival,
          ].sort(
            (a, b) =>
              new Date(a.takeoffTime || a.landingTime) -
              new Date(b.takeoffTime || b.landingTime),
          );

          return flights.map(async (flight, index) => {
            const fromCoords = await FlightsApi.fetchCoordinates(
              flight.departAirport,
            );
            const toCoords = await FlightsApi.fetchCoordinates(
              flight.arrivalAirport,
            );

            return {
              id: `${member.profile._id}-${index}`,
              userId: member.profile._id,
              name: `${
                member.profile.firstName
              } ${member.profile.lastName.charAt(0)}.`,
              color,
              flightNumber: flight.flightNumber,
              legNumber: index + 1,
              from: {
                name: flight.departAirport,
                coords: fromCoords,
                time: flight.takeoffTime ? new Date(flight.takeoffTime) : null,
              },
              to: {
                name: flight.arrivalAirport,
                coords: toCoords,
                time: flight.landingTime ? new Date(flight.landingTime) : null,
              },
            };
          });
        }),
      );

      const validFlights = (await Promise.all(mappedFlights.flat())).filter(
        (flight) => flight !== null,
      );

      // *** START: Added lines to remove duplicate flights
      const uniqueFlights = [];
      const seen = new Set();

      for (const flight of validFlights) {
        const fromTime = flight.from.time ? flight.from.time.getTime() : null;
        const toTime = flight.to.time ? flight.to.time.getTime() : null;
        const signature = [
          flight.userId,
          flight.from.name,
          fromTime,
          flight.to.name,
          toTime,
        ].join('|');

        if (!seen.has(signature)) {
          seen.add(signature);
          uniqueFlights.push(flight);
        }
      }
      // *** END: Added lines to remove duplicate flights

      const flightEvents = uniqueFlights.flatMap((flight) => [
        {
          id: `${flight.id}-dep`,
          type: 'Departure',
          person: flight.name,
          userId: flight.userId,
          airport: flight.from.name,
          time: flight.from.time,
          color: flight.color,
        },
        {
          id: `${flight.id}-arr`,
          type: 'Arrival',
          person: flight.name,
          userId: flight.userId,
          airport: flight.to.name,
          time: flight.to.time,
          color: flight.color,
        },
      ]);

      const sortedEvents = flightEvents
        .filter((event) => event.time)
        .sort((a, b) => a.time - b.time);

      set(
        ({ flightSlice }) => {
          flightSlice.flightPaths = uniqueFlights;
          flightSlice.sortedFlightEvents = sortedEvents;
        },
        false,
        'trip/fetchFlightPaths',
      );
      console.log('fetched flights');
    } catch (err) {
      get().errorSlice.newError(err);
      console.log('failed to fetch flights');
      throw err;
    }
  },
  setFlightPaths: (paths) => {
    set(
      ({ flightSlice }) => {
        flightSlice.flightPaths = paths;
      },
      false,
      'trip/setTrip',
    );
  },
  setSortedFlightEvents: (events) => {
    set(
      ({ flightSlice }) => {
        flightSlice.sortedFlightEvents = events;
      },
      false,
      'trip/setTrip',
    );
  },
});

export default createFlightSlice;

import { useEffect, useState } from 'react';
import { Car, Bus, Compass, MapPin, CalendarDays, Users, ArrowRight, LocateFixed } from 'lucide-react';
import { BookingFormModal, indiaDate } from './BookingFormModal';
import { POPULAR_LOCATIONS } from '@/utils/constants';
const tabs = [
  { id: 'car_rental', name: 'Car rental', Icon: Car },
  { id: 'tempo_traveller', name: 'Tempo traveller', Icon: Bus },
  { id: 'tour_package', name: 'Tour package', Icon: Compass },
] as const;
export function QuickBookingWidget({ route }: { route: { destination: string } }) {
  const [tab, setTab] = useState(0);
  const [pickup, setPickup] = useState('Tirupati');
  const [destination, setDestination] = useState(route.destination);
  const [date, setDate] = useState(indiaDate(1));
  const [count, setCount] = useState('4');
  const [open, setOpen] = useState(false);
  useEffect(() => {
    setDestination(route.destination);
    setPickup('Tirupati');
  }, [route]);
  return (
    <>
      <section id="plan" className="wrap planner">
        <div className="options">
          {tabs.map(({ id, name, Icon }, i) => (
            <button key={id} aria-pressed={tab === i} onClick={() => setTab(i)}>
              <Icon size={19} />
              {name}
            </button>
          ))}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setOpen(true);
          }}
        >
          <label>
            <span>
              <LocateFixed />
              Pickup
            </span>
            <input
              required
              pattern=".*\S.*"
              list="locations"
              value={pickup}
              onChange={(e) => setPickup(e.target.value)}
            />
          </label>
          <label>
            <span>
              <MapPin />
              Destination
            </span>
            <input
              required
              pattern=".*\S.*"
              list="locations"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
            />
          </label>
          <datalist id="locations">
            {POPULAR_LOCATIONS.map((l) => (
              <option key={l} value={l} />
            ))}
          </datalist>
          <label>
            <span>
              <CalendarDays />
              Pickup date
            </span>
            <input
              type="date"
              min={indiaDate()}
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </label>
          <label>
            <span>
              <Users />
              Passengers
            </span>
            <input
              type="number"
              required
              min={1}
              max={[8, 26, 50][tab]}
              value={count}
              onChange={(e) => setCount(e.target.value)}
            />
          </label>
          <button>
            Book a ride <ArrowRight size={19} />
          </button>
        </form>
      </section>
      {open && (
        <BookingFormModal
          isOpen
          onClose={() => setOpen(false)}
          serviceType={tabs[tab].id}
          initial={{ pickup, destination, date, count: Number(count) }}
        />
      )}
    </>
  );
}

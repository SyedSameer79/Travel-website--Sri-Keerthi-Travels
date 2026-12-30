import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, ArrowUpRight, Car, Bus, Compass, MapPin } from 'lucide-react';
import { QuickBookingWidget } from '@/components/booking/QuickBookingWidget';
import { SEO } from '@/components/common/SEO';
import { useBusiness } from '@/contexts/BusinessContext';

const routes = ['Tirumala', 'Chennai', 'Bengaluru'];
const services = [
  {
    name: 'Car rentals',
    copy: 'Sedans and SUVs for family trips and airport pickups',
    url: '/vehicles',
    Icon: Car,
  },
  {
    name: 'Tempo travellers',
    copy: '12 to 26 seats for weddings and group travel',
    url: '/tempo-travellers',
    Icon: Bus,
  },
  { name: 'Tour packages', copy: 'Temple visits and multi-day itineraries', url: '/tours', Icon: Compass },
];
export function HomePage() {
  const [route, setRoute] = useState({ destination: 'Tirumala' });
  const { settings } = useBusiness();
  return (
    <div className="skt">
      <SEO
        title="Sri Keerthi Travels | Tirupati Car Rentals, Tempo Travellers & Tours"
        description="Plan a trip from Tirupati with a local driver. Book a car, a tempo traveller or a tour package."
      />
      <section className="ghats">
        <img src="/ghats.webp" alt="A white cab on a winding hill road at sunrise" />
        <div className="wrap">
          <div className="intro">
            <div className="kicker">Tirupati, Andhra Pradesh</div>
            <h1>
              From Tirupati,
              <br />
              <em>to anywhere.</em>
            </h1>
            <p>
              Local cabs, group travel and temple tours with
              <br className="hidden sm:block" /> drivers who know these roads.
            </p>
            <a href="#plan">
              Plan your trip <ArrowDown size={17} />
            </a>
          </div>
          <span className="caption">
            <MapPin size={16} /> Tirumala Ghat Road
          </span>
        </div>
      </section>
      <QuickBookingWidget route={route} />
      <section className="wrap places">
        <div className="kicker">From Tirupati</div>
        <div className="sectionTitle">
          <h2>Popular routes</h2>
          <Link to="/tours">
            Explore tours <ArrowRight size={18} />
          </Link>
        </div>
        <div className="destinations">
          {routes.map((destination, i) => (
            <button
              key={destination}
              onClick={() => {
                setRoute({ destination });
                document.getElementById('plan')?.scrollIntoView({ block: 'center' });
              }}
              aria-label={'Plan a trip to ' + destination}
            >
              <img src={'/route-' + i + '.webp'} loading="lazy" alt="" />
              <span>
                {destination}
                <ArrowUpRight />
              </span>
            </button>
          ))}
        </div>
      </section>
      <section className="wrap services">
        <div>
          <div className="kicker">Our services</div>
          <h2>Choose your ride</h2>
          <a href={'tel:+91' + settings.primary_phone}>Call +91 {settings.primary_phone}</a>
        </div>
        <div>
          {services.map(({ name, copy, url, Icon }) => (
            <Link key={url} to={url}>
              <Icon />
              <span>
                {name}
                <small>{copy}</small>
              </span>
              <ArrowUpRight />
            </Link>
          ))}
          <Link to="/feedback">
            Traveller reviews <ArrowRight />
          </Link>
        </div>
      </section>
    </div>
  );
}

import CubeMark from './components/CubeMark';
import FogGrid from './components/FogGrid';
import Reveal from './components/Reveal';
import WaitlistForm from './components/WaitlistForm';
import useReveal from './components/useReveal';
import './App.css';

function Cloud({ left, top, width, delay = 0 }) {
  return <div className="cloud" style={{ left, top, width, animationDelay: `${-delay}s` }} />;
}

function Nav() {
  return (
    <nav>
      <div className="wrap">
        <a className="brand" href="#top"><CubeMark />KURUKURU</a>
        <div className="nl">
          <a href="#how">How it works</a>
          <a href="#roles">Pilots and Co-Pilots</a>
          <a href="#explore">Explore</a>
          <a href="#vault">Vault</a>
        </div>
        <a className="btn" href="#join">Join the waitlist</a>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <header className="hero" id="top">
      <Cloud left="6%" top={60} width={120} />
      <Cloud left="48%" top={130} width={150} delay={14} />
      <Cloud left="82%" top={50} width={100} delay={26} />
      <div className="wrap">
        <div>
          <span className="chip">Mumbai, coming soon</span>
          <h1>Same route. New dost.</h1>
          <p className="lead">Kurukuru matches you with people already going your way. Share the ride, split the cost, and uncover your city as you go.</p>
          <WaitlistForm />
        </div>
        <div className="phone-col">
          <div className="phone map">
            <img src="/mumbai-ride.webp" width="720" height="1477" alt="The Kurukuru map of Worli: a purple ride route runs past Atria Mall and ends at a sign reading kuru out, beside the Nehru Planetarium" />
          </div>
          <span className="cap">Worli, on the Kurukuru map.</span>
        </div>
      </div>
      <div className="ground" />
    </header>
  );
}

function HowItWorks() {
  return (
    <section className="s" id="how">
      <div className="wrap">
        <Reveal className="head">
          <span className="chip" style={{ alignSelf: 'flex-start' }}>How it works</span>
          <h2>Three steps from here to there</h2>
        </Reveal>
        <div className="steps">
          <Reveal className="blk step">
            <div className="num">1</div>
            <h3>Plan a ride</h3>
            <p>Pick a start and a destination. Add a time and repeat days if the trip happens every week. Choose Pilot if you are driving or Co-Pilot if you need a lift.</p>
          </Reveal>
          <Reveal className="blk step" delay={0.1}>
            <div className="num">2</div>
            <h3>Get matched</h3>
            <p>
              Every match has a <span className="mk" style={{ background: 'var(--g1)' }}>Kuru in</span> and a{' '}
              <span className="mk" style={{ background: 'var(--gold)' }}>Kuru out</span> point, where the Co-Pilot gets on and off the Pilot's route.
            </p>
          </Reveal>
          <Reveal className="blk step" delay={0.2}>
            <div className="num">3</div>
            <h3>Ride and earn</h3>
            <p>Finish the trip to collect coins in your Vault and XP toward your next level. New badges unlock along the way.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Roles() {
  return (
    <section className="s alt-bg" id="roles">
      <div className="wrap">
        <Reveal className="head">
          <span className="chip" style={{ alignSelf: 'flex-start' }}>Matchmaking Engine</span>
          <h2>Pilots &amp; Co-Pilots. Equals.</h2>
          <p>
            We intentionally removed "Driver" and "Rider" from our vocabulary. Instantly flip a switch in the app to offer your vehicle as a <strong>Pilot</strong>, or drop a pin to find a super-fast 2-minute trip as a <strong>Co-Pilot</strong>. No formal hierarchy, no bargaining in the 95°F heat.
          </p>
        </Reveal>
        <div className="two">
          <Reveal className="blk role" style={{ background: '#E6F1D6' }}>
            <span className="mk" style={{ background: 'var(--g1)', alignSelf: 'flex-start' }}>Pilot</span>
            <h3>You are driving</h3>
            <ul>
              <li><i /><p>See your full route from start to destination.</p></li>
              <li><i /><p>See each Co-Pilot's Kuru in and Kuru out, highlighted on your route.</p></li>
              <li><i /><p>Accept or decline a match and earn coins for the ride.</p></li>
            </ul>
          </Reveal>
          <Reveal className="blk role" style={{ background: '#FBF0CF' }} delay={0.1}>
            <span className="mk" style={{ background: 'var(--gold)', alignSelf: 'flex-start' }}>Co-Pilot</span>
            <h3>You need a lift</h3>
            <ul>
              <li><i style={{ background: 'var(--gold)' }} /><p>See only your Kuru in and Kuru out on the map.</p></li>
              <li><i style={{ background: 'var(--gold)' }} /><p>The Pilot's route stays private. You get the pickup time and the fare.</p></li>
              <li><i style={{ background: 'var(--gold)' }} /><p>Confirm the ride, or cancel before it starts.</p></li>
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Explore() {
  return (
    <section className="s" id="explore">
      <div className="wrap explore">
        <Reveal>
          <span className="chip">Hexbin Trajectory</span>
          <h2 style={{ margin: '16px 0 20px' }}>Unmask the Fog of War</h2>
          <p style={{ fontSize: 19 }}>
            Your city map starts hidden in fog. As you move around, the fog clears for good. Leave a note at a spot you like for the next explorer to find.
          </p>
          <div className="pts">
            <div>
              <span className="mini" style={{ background: 'var(--red)' }}>
                <svg width="16" height="16" viewBox="0 0 16 16"><rect x="3" y="1" width="2.5" height="14" fill="#1F2A1D" /><path d="M5.5 2h8v6h-8z" fill="#fff" /></svg>
              </span>
              <p><b>Plant a flag</b>Leave a landmark note wherever you are, from any screen with a map.</p>
            </div>
            <div>
              <span className="mini" style={{ background: 'var(--g1)' }}>
                <svg width="16" height="16" viewBox="0 0 16 16"><rect x="2" y="2" width="12" height="12" fill="none" stroke="#1F2A1D" strokeWidth="3" /></svg>
              </span>
              <p><b>Discover new territory</b>New ground earns +50 XP.</p>
            </div>
            <div>
              <span className="mini" style={{ background: 'var(--gold)' }}>
                <svg width="16" height="16" viewBox="0 0 16 16"><rect x="3" y="1" width="2.5" height="14" fill="#1F2A1D" /><path d="M5.5 2h8v6h-8z" fill="#1F2A1D" /></svg>
              </span>
              <p><b>First to find it</b>Gold flags mark places nobody else has found yet.</p>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <FogGrid />
        </Reveal>
      </div>
    </section>
  );
}

function XpBars() {
  const [ref, seen] = useReveal();
  return (
    <div className="xp" ref={ref}>
      {Array.from({ length: 10 }, (_, i) => (
        <i key={i} className={seen && i < 7 ? 'on' : ''} style={{ transitionDelay: seen ? `${200 + i * 110}ms` : undefined }} />
      ))}
    </div>
  );
}

function Vault() {
  return (
    <section className="s alt-bg" id="vault">
      <div className="wrap">
        <Reveal className="head">
          <span className="chip" style={{ alignSelf: 'flex-start' }}>Frictionless Ledger</span>
          <h2>Kurukuru Coins</h2>
          <p>
            No cash. No scanning ₹10 UPI codes. Trips strictly deduct dynamically calculated KuruCoins from the Co-Pilot based on live fuel efficiency algorithms, instantly dropping them into the Pilot's Vault. Save them, spend them on rides, or cash them out.
          </p>
        </Reveal>
        <div className="vault">
          <Reveal className="blk vc">
            <svg width="56" height="56" viewBox="0 0 24 24" aria-hidden="true">
              <rect x="2" y="2" width="20" height="20" rx="3" fill="#E8B23A" stroke="#1F2A1D" strokeWidth="2.5" />
              <rect x="5" y="5" width="6" height="3" fill="#F6D77A" />
              <rect x="4" y="16" width="16" height="3" fill="#B98A1E" />
              <rect x="10" y="9" width="4" height="6" fill="#B98A1E" />
            </svg>
            <h3>Coins</h3>
            <p>Earn coins for every ride you offer. Spend them as a Co-Pilot. Your balance lives in the Vault.</p>
          </Reveal>
          <Reveal className="blk vc" delay={0.1}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div className="lv">7</div>
              <div style={{ flex: 1 }}><XpBars /></div>
            </div>
            <h3>XP and levels</h3>
            <p>Rides, flags and new territory fill your XP bar. Fill it and you level up.</p>
          </Reveal>
          <Reveal className="blk vc" delay={0.2}>
            <div style={{ width: 56, height: 56, background: 'var(--g1)', border: '3px solid var(--ink)', borderRadius: 6, boxShadow: 'inset 0 -6px 0 var(--g2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="34" height="34" viewBox="0 0 24 24" aria-hidden="true">
                <rect x="4" y="2" width="3" height="21" fill="#1F2A1D" />
                <path d="M7 3h13v9H7z" fill="#E8B23A" stroke="#1F2A1D" strokeWidth="2.5" strokeLinejoin="round" />
              </svg>
            </div>
            <h3>Badges</h3>
            <p>Unlock badges like Trailblazer by discovering new spots around your city.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Groups() {
  return (
    <section className="only">
      <div className="wrap">
        <div>
          <h2>Your people first.</h2>
          <p style={{ marginTop: 10, maxWidth: 560 }}>Sign in with your college email and, if your college is listed, you ride with people from your college. Everyone else rides together in the Kurukuru Commune.</p>
        </div>
      </div>
    </section>
  );
}

function Final() {
  return (
    <section className="final">
      <Cloud left="8%" top={50} width={110} />
      <Cloud left="76%" top={90} width={130} delay={20} />
      <div className="wrap">
        <h2>See you on the map.</h2>
        <p className="final-note">Kurukuru is coming to Mumbai soon. Join the waitlist and we will tell you when it opens near you.</p>
        <a className="btn" href="#join">Join the waitlist</a>
      </div>
      <div className="ground" />
      <div className="dirt" />
    </section>
  );
}

export default function App() {
  return (
    <>
      <Nav />
      <Hero />
      <HowItWorks />
      <Roles />
      <Explore />
      <Vault />
      <Groups />
      <Final />
      <footer>
        <div className="wrap">
          <span className="px" style={{ fontSize: 20, letterSpacing: 2 }}>KURUKURU</span>
          <span>
            <a href="/privacy" style={{ color: 'inherit' }}>Privacy</a> · <a href="/terms" style={{ color: 'inherit' }}>Terms</a> · <a href="/delete-account" style={{ color: 'inherit' }}>Delete account</a> · <a href="/support" style={{ color: 'inherit' }}>Support</a>
          </span>
          <span>© 2026 Kurukuru. Exploring the Neon Frontier.</span>
        </div>
      </footer>
    </>
  );
}

import { site } from '../lib/site';

const features = [
  ['Steer & shoot', 'Drag to move your squad. It fires automatically, and your shots upgrade the gates ahead.'],
  ['Pick the right gate', 'Add, multiply or avoid. Every choice changes the size of your squad.'],
  ['Beat the boss', 'Each level ends in a bigger boss. Grab gun crates to hit harder.'],
  ['3D, made for phones', 'Low-poly 3D, one-finger controls, and short levels you can play anywhere.'],
  ['Power-ups & airstrikes', 'Grab shields, rapid fire and coin magnets, then call in a jet when things get rough.'],
  ['120 levels, 12 worlds', 'From grasslands to a volcano, a neon city and the red planet, each with its own world boss.'],
  ['Quests, ranks & badges', 'Quest XP raises your rank and unlocks weapons, sidekicks, glowing uniforms and badges for your flag.'],
  ['It never ends', 'After level 120 the worlds return in new colours. Upgrades, quests and ranks have no limit either.'],
  ['Free, no real-money purchases', 'Coins are earned by playing. Progress is saved on your device.'],
];

const shots = [
  ['gates', 'A squad running toward two gates, choosing which boost to take'],
  ['enemies', 'Shield troops, runners and a giant brute charging the squad at night'],
  ['boss', 'An airstrike hitting a blue robot boss in the desert'],
  ['snow', 'The squad crossing a snowy forest road'],
  ['cherry', 'Pink cherry trees and falling petals along the road in Cherry Valley'],
  ['volcano', 'The squad running between lava fields toward an erupting volcano'],
  ['coast', 'A beach road lined with palm trees and turquoise water'],
  ['neon', 'The Neon Overlord, a crowned robot boss, in front of a night skyline'],
];

export default function Home() {
  return (
    <div className="wrap">
      <section className="hero">
        <p className="muted">A game by {site.org}</p>
        <h1>{site.game}</h1>
        <p>Lead your squad through the gates, outgun the enemies and take down the boss.</p>
        <p className="row" style={{ justifyContent: 'flex-start' }}>
          {site.playStore ? <a className="btn ghost" href={site.playStore}>Get it on Google Play</a> : <span className="btn ghost" aria-disabled="true">Google Play: coming soon</span>}
          {site.playWeb ? <a className="btn ghost" href={site.playWeb}>Try it on web</a> : <span className="btn ghost" aria-disabled="true">Web: coming soon</span>}
        </p>
      </section>
      <section className="shots" aria-label="Screenshots">
        {shots.map(([n, alt]) => <img key={n} src={`/${n}.webp`} alt={alt} width={620} height={1342} />)}
      </section>
      <section className="section" aria-labelledby="f">
        <h2 id="f">Features</h2>
        <div className="grid">{features.map(([t, d]) => <div className="card" key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
      </section>
      <section className="section" aria-labelledby="h">
        <h2 id="h">How to play</h2>
        <ol><li>Drag left or right to steer.</li><li>Shoot the gates to boost them and pick the best one.</li><li>Collect gun crates, then defeat the boss to clear the level.</li></ol>
      </section>
    </div>
  );
}

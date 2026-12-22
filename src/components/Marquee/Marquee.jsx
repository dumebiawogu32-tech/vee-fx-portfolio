import { Tag } from '../ui/Tag';
import './Marquee.css';

/**
 * Infinite horizontal strip of mono pill tags separated by ✰ (reference §5.5).
 * The track is rendered twice and translated -50% for a seamless loop.
 * The first item is filled as the accent pill.
 */
export function Marquee({ items, speed = 40 }) {
  const group = (hidden) => (
    <ul className="marquee__group" aria-hidden={hidden || undefined}>
      {items.map((text, i) => (
        <li key={i} className="marquee__item">
          <span className="marquee__star" aria-hidden="true">
            ✰
          </span>
          <Tag filled={i === 0}>{text}</Tag>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="marquee" style={{ '--marquee-duration': `${speed}s` }}>
      <div className="marquee__track">
        {group(false)}
        {group(true)}
      </div>
    </div>
  );
}

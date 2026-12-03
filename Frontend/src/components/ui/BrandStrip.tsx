import { BRANDS } from '../../data/site';

/** "We Deal In" strip from the brochure cover, as a slow, pausable ticker. */
export function BrandStrip() {
  return (
    <section className="brand-strip" aria-labelledby="brand-strip-title">
      <div className="container brand-strip__inner">
        <h2 id="brand-strip-title" className="brand-strip__label">
          We Deal In
        </h2>
        <div className="brand-strip__viewport">
          <ul className="brand-strip__track">
            {BRANDS.map((brand) => (
              <li key={brand}>{brand}</li>
            ))}
            <li className="brand-strip__more">&amp; more</li>
            {/* Duplicate run for a seamless loop; hidden from assistive tech */}
            {BRANDS.map((brand) => (
              <li key={`dup-${brand}`} aria-hidden="true" className="brand-strip__dup">
                {brand}
              </li>
            ))}
            <li aria-hidden="true" className="brand-strip__more brand-strip__dup">
              &amp; more
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

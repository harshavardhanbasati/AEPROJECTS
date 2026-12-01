import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PRODUCT_CATEGORIES } from '../../data/productCategories';
import { Button } from '../ui/Button';
import { SectionHeading } from '../ui/SectionHeading';

export function ProductCategories() {
  return (
    <section
      className="section section--warm section--bordered-bottom"
      aria-labelledby="products-heading"
    >
      <div className="container">
        <SectionHeading
          eyebrow="Equipment Categories"
          title="Analytical and laboratory equipment categories"
          description="Laboratory instruments, process analyzers, and testing apparatus covered across our brochure-listed equipment groups."
          headingId="products-heading"
        />

        <div className="grid-2" style={{ marginBottom: '40px' }}>
          <div>
            <div className="media-frame media-4x3">
              <img
                src="/images/laboratory-equipment.webp"
                alt="Industrial analytical laboratory bench with electrochemical analyzer, glass sample vials, and analytical balance"
                width={1200}
                height={851}
                style={{ objectPosition: 'center center' }}
                loading="lazy"
              />
            </div>
            <p className="media-caption">
              Illustrative analytical testing bench showing titration and
              electrochemical measurement equipment.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h3 className="h2" style={{ fontSize: 'clamp(1.5rem, 2.2vw, 2rem)' }}>
              Structured coverage for laboratory and online testing
            </h3>
            <p className="body-md">
              We support industrial laboratories, utility plants, and water
              treatment facilities with benchtop analyzers, sample-preparation
              units, microbiology equipment, and continuous online monitoring
              systems.
            </p>
            <p className="body-md">
              Select a category below to review brochure-listed equipment items
              or request technical specifications for your application.
            </p>
            <div style={{ paddingTop: '6px' }}>
              <Button to="/products" variant="primary">
                Browse All Equipment Categories
              </Button>
            </div>
          </div>
        </div>

        <div className="grid-3">
          {PRODUCT_CATEGORIES.map((category) => (
            <article key={category.id} className="card card--interactive category-card">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <span className="category-card__meta">
                  {category.items.length} Listed Items
                </span>
                <h3 className="h3">{category.title}</h3>
                <p className="service-card__desc">{category.summary}</p>
              </div>
              <Link
                to={`/products?category=${category.id}`}
                className="text-link"
              >
                View {category.shortTitle}
                <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

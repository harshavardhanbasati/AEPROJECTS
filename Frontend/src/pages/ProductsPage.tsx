import { useEffect } from 'react';
import { Mail } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { EnquiryCTA } from '../components/sections/EnquiryCTA';
import { Button } from '../components/ui/Button';
import { COMPANY, buildMailtoHref } from '../data/company';
import {
  PRODUCT_CATEGORIES,
  type ProductCategoryId,
} from '../data/productCategories';

export function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawCategory = searchParams.get('category') ?? 'all';
  const validIds = new Set<string>(PRODUCT_CATEGORIES.map((c) => c.id));
  const activeFilter: 'all' | ProductCategoryId = validIds.has(rawCategory)
    ? (rawCategory as ProductCategoryId)
    : 'all';

  useEffect(() => {
    document.title = `Products | ${COMPANY.shortName} — ${COMPANY.legalName}`;
  }, []);

  const visibleCategories =
    activeFilter === 'all'
      ? PRODUCT_CATEGORIES
      : PRODUCT_CATEGORIES.filter((c) => c.id === activeFilter);

  const handleFilterChange = (category: 'all' | ProductCategoryId) => {
    if (category === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };

  return (
    <>
      <section className="page-banner">
        <div className="container page-banner__inner">
          <span className="eyebrow">Equipment &amp; Analyzers</span>
          <h1 className="h1">
            Laboratory and online analytical equipment categories.
          </h1>
          <p className="body-lg">
            Browse brochure-listed product groups across water analysis, oil
            analysis, bacteriology, coal testing, online monitoring, and general
            laboratory instrumentation.
          </p>
        </div>
      </section>

      <section className="section section--warm section--bordered-bottom">
        <div className="container">
          <div
            className="filter-bar"
            role="tablist"
            aria-label="Filter equipment categories"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === 'all'}
              className={`filter-tab ${activeFilter === 'all' ? 'filter-tab--active' : ''}`}
              onClick={() => handleFilterChange('all')}
            >
              All Categories ({PRODUCT_CATEGORIES.length})
            </button>
            {PRODUCT_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={activeFilter === category.id}
                className={`filter-tab ${activeFilter === category.id ? 'filter-tab--active' : ''}`}
                onClick={() => handleFilterChange(category.id)}
              >
                {category.shortTitle}
              </button>
            ))}
          </div>

          <div className="grid" style={{ gap: '24px' }}>
            {visibleCategories.map((category) => (
              <article
                key={category.id}
                className="card"
                style={{ padding: 'clamp(24px, 3vw, 34px)' }}
              >
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    gap: '16px',
                    marginBottom: '20px',
                    paddingBottom: '18px',
                    borderBottom: '1px solid var(--color-border)',
                  }}
                >
                  <div style={{ maxWidth: '680px' }}>
                    <span className="category-card__meta">
                      {category.items.length} Listed Items
                    </span>
                    <h2
                      className="h2"
                      style={{
                        fontSize: 'clamp(1.375rem, 2vw, 1.75rem)',
                        marginTop: '6px',
                        marginBottom: '8px',
                      }}
                    >
                      {category.title}
                    </h2>
                    <p className="body-md">{category.summary}</p>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                    <Button
                      to={`/contact?topic=${encodeURIComponent(category.title)}`}
                      variant="primary"
                      size="sm"
                    >
                      Request Quote / Info
                    </Button>
                    <Button
                      href={buildMailtoHref(category.enquirySubject)}
                      variant="secondary"
                      size="sm"
                    >
                      <Mail size={15} strokeWidth={1.75} aria-hidden="true" />
                      Email Enquiry
                    </Button>
                  </div>
                </div>

                <div className="tag-list" style={{ marginBottom: category.applications ? '24px' : '0' }}>
                  {category.items.map((item) => (
                    <span key={item} className="tag">
                      {item}
                    </span>
                  ))}
                </div>

                {category.applications && (
                  <div
                    style={{
                      paddingTop: '20px',
                      borderTop: '1px solid var(--color-border)',
                    }}
                  >
                    <h3
                      className="h3"
                      style={{ marginBottom: '14px', fontSize: '17px' }}
                    >
                      Application &amp; Parameter Matrix
                    </h3>
                    <div className="grid-2" style={{ gap: '16px', alignItems: 'stretch' }}>
                      {category.applications.map((row) => (
                        <div
                          key={row.application}
                          style={{
                            padding: '16px',
                            borderRadius: 'var(--radius-sm)',
                            backgroundColor: 'var(--color-bg-light)',
                            border: '1px solid var(--color-border)',
                          }}
                        >
                          <strong
                            style={{
                              display: 'block',
                              fontSize: '14.5px',
                              color: 'var(--color-ink)',
                              marginBottom: '6px',
                            }}
                          >
                            {row.application}
                          </strong>
                          <p
                            style={{
                              fontSize: '14px',
                              lineHeight: 1.55,
                              color: 'var(--color-body)',
                            }}
                          >
                            {row.parameters}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            ))}
          </div>

          <p
            className="body-md"
            style={{
              marginTop: '24px',
              fontSize: '14px',
              color: 'var(--color-muted)',
            }}
          >
            Note: Equipment specifications, manufacturer options, and delivery
            timelines are confirmed against specific application requirements on
            enquiry.
          </p>
        </div>
      </section>

      <EnquiryCTA />
    </>
  );
}

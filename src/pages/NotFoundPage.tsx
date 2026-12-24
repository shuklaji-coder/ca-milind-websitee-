import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';

export const NotFoundPage: React.FC = () => {
  return (
    <>
      <PageMeta
        title="Page Not Found"
        description="The requested page could not be found on GOTHAL & CO."
        path="/404"
      />
      <section className="flex min-h-[75vh] items-center bg-pearl pt-24">
        <div className="editorial-container text-center">
          <p className="eyebrow-label">404</p>
          <h1 className="mt-4 font-serif text-4xl font-medium text-navy sm:text-5xl">
            Page Not Found
          </h1>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-charcoal/80">
            The page you requested does not exist or has moved. Return to the GOTHAL &amp; CO.
            homepage to continue browsing.
          </p>
          <Link to="/" className="btn-primary mt-8">
            <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
            <span>Back to Home</span>
          </Link>
        </div>
      </section>
    </>
  );
};

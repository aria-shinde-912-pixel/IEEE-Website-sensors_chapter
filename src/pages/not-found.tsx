import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Home, Calendar, Mail } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <>
      <Helmet>
        <title>Page Not Found — IEEE Student Chapter</title>
        <meta name="description" content="The page you were looking for could not be found." />
        <meta name="robots" content="noindex" />
      </Helmet>

      <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 py-24 text-center">
        {/* 404 display */}
        <div
          aria-hidden="true"
          className="mb-4 font-black text-[clamp(5rem,20vw,10rem)] leading-none text-ieee-blue/10 select-none"
        >
          404
        </div>

        <h1 className="mb-3 text-3xl font-black text-ieee-navy md:text-4xl">
          Page not found
        </h1>
        <p className="mb-8 max-w-md text-base leading-relaxed text-slate-500">
          The page you were looking for doesn't exist or may have been moved.
          Try navigating to one of the links below.
        </p>

        {/* Quick nav */}
        <div className="mb-8 flex flex-col gap-3 sm:flex-row">
          <Button asChild className="rounded-full bg-ieee-blue text-white hover:bg-ieee-navy">
            <Link to="/">
              <Home className="mr-2 h-4 w-4" aria-hidden="true" />
              Back to home
            </Link>
          </Button>
          <Button asChild variant="outline" className="rounded-full border-ieee-blue text-ieee-blue hover:bg-ieee-blue hover:text-white">
            <Link to="/events">
              <Calendar className="mr-2 h-4 w-4" aria-hidden="true" />
              View events
            </Link>
          </Button>
          <Button asChild variant="outline" className="rounded-full border-slate-300 text-slate-600 hover:border-ieee-blue hover:text-ieee-blue">
            <Link to="/contact">
              <Mail className="mr-2 h-4 w-4" aria-hidden="true" />
              Contact us
            </Link>
          </Button>
        </div>

        <Link
          to="/"
          className="flex items-center gap-1.5 text-sm text-ieee-gray hover:text-ieee-blue"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Go back to IEEE Student Chapter
        </Link>
      </div>
    </>
  );
}

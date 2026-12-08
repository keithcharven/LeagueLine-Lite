import { Link } from 'react-router';

export default function NotFoundPage() {
  return (
    <div className="mx-auto max-w-md rounded-xl border border-slate-800 bg-slate-900 p-8 text-center">
      <p className="text-4xl font-black text-blue-500">404</p>
      <h1 className="mt-2 text-xl font-bold text-white">Route Not Found</h1>
      <p className="mt-2 text-sm text-slate-400">
        The page you requested does not exist in LeagueLine Lite.
      </p>
      <Link
        to="/"
        className="mt-5 inline-block rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500"
      >
        Return to Leagues
      </Link>
    </div>
  );
}
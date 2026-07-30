import { Link } from "react-router";

export default function NotFound() {
  return (
    <section className="flex min-h-[calc(100vh-14rem)] items-center">
      <div>
        <p className="text-sm text-app-muted">404</p>
        <h1 className="mt-3 text-xl text-app-text md:text-4xl">
          page not found
        </h1>
        <Link
          to="/"
          className="mt-8 inline-block py-2 text-sm lowercase text-app-muted transition-colors hover:text-app-accent md:text-lg"
        >
          back home
        </Link>
      </div>
    </section>
  );
}

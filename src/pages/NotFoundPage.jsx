import { Link } from "react-router-dom";
import PageMeta from "../components/ui/PageMeta.jsx";
import Reveal from "../components/ui/Reveal.jsx";
import SectionLabel from "../components/ui/SectionLabel.jsx";

export default function NotFoundPage() {
  return (
    <>
      <PageMeta
        description="The page you're looking for could not be found."
        title="Page not found"
      />
      <section className="flex min-h-[65vh] items-center px-5 py-20 sm:px-8 lg:px-12">
        <Reveal className="mx-auto w-full max-w-[800px]" variant="rise">
          <SectionLabel className="mb-5">404 / PAGE NOT FOUND</SectionLabel>
          <h1 className="page-title">
            Looks like this path
            <br />
            <span className="text-lilac">goes nowhere.</span>
          </h1>
          <p className="mt-6 max-w-[520px] text-[15px] leading-7 text-muted">
            The page may have moved or the address might be mistyped. Head back
            to the home page and pick up from there.
          </p>
          <Link className="button-primary mt-8" to="/">
            Back to home <span aria-hidden="true">↗</span>
          </Link>
        </Reveal>
      </section>
    </>
  );
}

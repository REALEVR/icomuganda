import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { PageIntro, Photo } from "../components/ui";

export function NotFound() {
  return (
    <>
      <Helmet><title>Page not found | ICOM Uganda</title><meta name="robots" content="noindex" /></Helmet>
      <PageIntro title="This plinth is empty">
        <p>The page you asked for isn't here. It may have moved, or the address may have a typing mistake.</p>
        <p className="mt-6 flex flex-wrap gap-3">
          <Link to="/" className="btn btn-primary">Go to the home page</Link>
          <Link to="/museums" className="btn btn-outline">Find a museum</Link>
        </p>
      </PageIntro>
      <div className="wrap pb-24"><Photo name="hall" alt="A large, nearly empty gallery with white plinths" className="aspect-[21/9]" /></div>
    </>
  );
}

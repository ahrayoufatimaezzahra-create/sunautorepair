import Link from "next/link";
import { Phone, Home, Wrench } from "lucide-react";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

export default function NotFound() {
  return (
    <section className="section bg-white">
      <div className="container-tight flex flex-col items-center text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary-100 text-primary-600">
          <Wrench className="h-10 w-10" aria-hidden="true" />
        </div>
        <h1 className="mt-6 text-4xl sm:text-5xl">404 — Page Not Found</h1>
        <p className="mt-4 max-w-md text-secondary-600">
          Looks like this page took a wrong turn. The page you're looking for doesn't exist or
          has been moved.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg">
            <Link href="/">
              <Home className="h-5 w-5" aria-hidden="true" />
              Back to Home
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href={`tel:${siteConfig.phoneRaw}`}>
              <Phone className="h-5 w-5" aria-hidden="true" />
              Call Us: {siteConfig.phone}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";

import { iconMap } from "@/lib/icon-map";
import type { Service } from "@/lib/data/services";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function ServiceCard({ service }: { service: Service }) {
  const Icon = iconMap[service.icon];

  return (
    <Card className="group flex h-full flex-col transition-shadow hover:shadow-lg">
      <CardHeader>
        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary-100 text-primary-600 transition-colors group-hover:bg-primary group-hover:text-secondary-900">
          {Icon && <Icon className="h-6 w-6" aria-hidden="true" />}
        </div>
        <CardTitle className="mt-2">
          <Link href={`/services/${service.slug}`} className="hover:text-primary-600">
            {service.name}
          </Link>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col">
        <p className="flex-1 text-sm text-secondary-600">{service.shortDescription}</p>
        <div className="mt-4 flex items-center gap-1.5 text-xs font-medium text-secondary-500">
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          {service.estimatedTime}
        </div>
        <Link
          href={`/services/${service.slug}`}
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 hover:text-primary-700"
        >
          Learn more
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </CardContent>
    </Card>
  );
}

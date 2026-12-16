import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailView } from "@/components/pages/ServiceDetailView";
import { JsonLd } from "@/components/seo/JsonLd";
import { services } from "@/data/services";
import { serviceDetails } from "@/data/serviceDetails";
import { breadcrumb, pageMetadata } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.values(serviceDetails).map((detail) => ({ slug: detail.slug }));
}
const findService = (slug: string) =>
  services.find((service) => serviceDetails[service.id]?.slug === slug);

type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = findService(slug);
  if (!service)
    return { title: "Service introuvable", robots: { index: false } };
  return pageMetadata({
    title: `${service.title.fr} — Rosaire Kakpo`,
    description: service.summary.fr,
    path: `/services/${slug}`,
  });
}
export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = findService(slug);
  if (!service) notFound();
  return (
    <>
      <JsonLd
        data={breadcrumb([
          { name: "Services", path: "/services" },
          { name: service.title.fr, path: `/services/${slug}` },
        ])}
      />
      <ServiceDetailView id={service.id} />
    </>
  );
}

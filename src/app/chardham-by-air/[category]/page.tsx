import type { Metadata } from "next";
import { YatraDetailPage } from "@/components/yatra-detail-page";
import { getYatraCategory, yatraCategories } from "@/lib/site";

type AirPackagePageProps = {
  params: Promise<{ category: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return yatraCategories.map(({ id }) => ({ category: id }));
}

export async function generateMetadata({
  params,
}: AirPackagePageProps): Promise<Metadata> {
  const { category: categoryId } = await params;
  const category = getYatraCategory(categoryId);

  return {
    title: `${category?.title ?? "Yatra"} by Helicopter`,
    description: category
      ? `${category.description} Helicopter operator, route, schedule, fares and availability require confirmation.`
      : "Chardham Yatra helicopter travel package information.",
  };
}

export default async function AirPackagePage({
  params,
}: AirPackagePageProps) {
  const { category } = await params;
  return <YatraDetailPage mode="air" categoryId={category} />;
}

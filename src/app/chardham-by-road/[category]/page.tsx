import type { Metadata } from "next";
import { YatraDetailPage } from "@/components/yatra-detail-page";
import { getYatraCategory, yatraCategories } from "@/lib/site";

type RoadPackagePageProps = {
  params: Promise<{ category: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return yatraCategories.map(({ id }) => ({ category: id }));
}

export async function generateMetadata({
  params,
}: RoadPackagePageProps): Promise<Metadata> {
  const { category: categoryId } = await params;
  const category = getYatraCategory(categoryId);

  return {
    title: `${category?.title ?? "Yatra"} by Road`,
    description: category
      ? `${category.description} Enquire about road travel planning from Haridwar or Delhi.`
      : "Chardham Yatra road travel package information.",
  };
}

export default async function RoadPackagePage({
  params,
}: RoadPackagePageProps) {
  const { category } = await params;
  return <YatraDetailPage mode="road" categoryId={category} />;
}

import type { Metadata } from "next";
import { YatraDetailPage } from "@/components/yatra-detail-page";
import { getYatraCategory, yatraCategories } from "@/lib/site";
import { officialRoadPackages } from "@/lib/yatra-packages";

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
  const packageOptions = officialRoadPackages.filter(
    (pack) => pack.categoryId === categoryId,
  );

  return {
    title:
      categoryId === "ek-dham-yatra"
        ? "Badrinath Dham Yatra 2027 & Kedarnath Packages"
        : `${category?.title ?? "Yatra"} 2027 by Road`,
    description: category
      ? `${category.description} ${
          packageOptions.some((pack) => pack.id === "badrinath-delhi-04n05d")
            ? "Explore the Badrinath Dham Yatra 04 Nights / 05 Days package from Delhi and official per-person rates."
            : "Enquire about road travel planning from Haridwar or Delhi."
        }`
      : "Chardham Yatra road travel package information.",
  };
}

export default async function RoadPackagePage({
  params,
}: RoadPackagePageProps) {
  const { category } = await params;
  return <YatraDetailPage mode="road" categoryId={category} />;
}

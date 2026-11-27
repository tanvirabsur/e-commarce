import { Metadata } from "next";
import { notFound } from "next/navigation";
import { MOCK_PRODUCTS, MOCK_STORES } from "@/lib/mock-data";
import { generateProductSchema, generateBreadcrumbSchema } from "@/lib/seo-config";
import ProductDetailView from "@/components/product/ProductDetailView";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export const instant = false;

export function generateStaticParams() {
  return MOCK_PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = MOCK_PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    return {
      title: "Product Not Found | Elyqor",
      description: "The requested product is not available.",
    };
  }

  const primaryImage = product.media.find((m) => m.isPrimary)?.url || product.media[0]?.url;

  return {
    title: `${product.name} | Buy Online with Cash on Delivery | Elyqor`,
    description: product.seo.description,
    alternates: {
      canonical: product.seo.canonicalUrl || `https://elyqor.com/products/${product.slug}`,
    },
    openGraph: {
      title: `${product.name} | Elyqor Studio Bangladesh`,
      description: product.seo.description,
      url: `https://elyqor.com/products/${product.slug}`,
      siteName: "Elyqor Studio",
      images: primaryImage ? [{ url: primaryImage, alt: product.name }] : [],
      type: "website",
      locale: "en_BD",
    },
    twitter: {
      card: "summary_large_image",
      title: product.seo.title,
      description: product.seo.description,
      images: primaryImage ? [primaryImage] : [],
    },
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const product = MOCK_PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  const productSchema = generateProductSchema(product);
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "https://elyqor.com" },
    { name: product.category, url: `https://elyqor.com/#new-collection` },
    { name: product.name, url: `https://elyqor.com/products/${product.slug}` }
  ]);

  const relatedProducts = MOCK_PRODUCTS.filter(
    (p) => p.id !== product.id && (p.categorySlug === product.categorySlug || p.approvalStatus === "approved")
  );

  const store = MOCK_STORES.find((s) => s.slug === product.storeSlug || s.id === product.sellerId);

  return (
    <>
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Luxury Redesigned Product Detail Experience */}
      <ProductDetailView
        product={product}
        relatedProducts={relatedProducts}
        store={store}
      />
    </>
  );
}

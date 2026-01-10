import Dashboard from '@/app/components/dashboard/dashboard';
import ProductsTable, {
  DashboardProduct,
} from '@/app/components/dashboard/productsTable';
import { allProducts as tubeProducts } from '@/app/products/tubes/[id]/products';
import { allProducts as tobaccoProducts } from '@/app/products/tobacco/[id]/products';
import { allProducts as accessoryProducts } from '@/app/products/accessories/[id]/products';
import { allProducts as paperProducts } from '@/app/products/papers/[id]/products';

const CATEGORY_LABELS: Record<string, string> = {
  tubes: 'Cigarette Tubes',
  tobacco: 'Shisha Tobacco',
  accessories: 'Accessories',
  papers: 'Rolling Papers',
};

type RawProduct = {
  id?: number | string;
  name?: string;
  brand?: string;
  category?: string;
  size?: string;
  tip?: string;
  type?: string;
  grammage?: number | string;
  detailUrl?: string;
  imageUrl?: string;
};

const combinedProducts: DashboardProduct[] = [
  ...tubeProducts,
  ...tobaccoProducts,
  ...accessoryProducts,
  ...paperProducts,
]
  .map((product) => normalizeProduct(product))
  .filter((product): product is DashboardProduct => Boolean(product))
  .sort((a, b) => a.name.localeCompare(b.name));

const totalCategories = new Set(combinedProducts.map((product) => product.category));
const totalBrands = new Set(combinedProducts.map((product) => product.brand));

export default function DashboardProductsPage() {
  const userEmail = 'sarc007@gmail.com';

  return (
    <Dashboard userEmail={userEmail} contentClassName="p-0">
      <div className="h-full w-full">
        <ProductsTable products={combinedProducts} />
      </div>
    </Dashboard>
  );
}

function StatTile({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white shadow-sm">
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-gray-400">
        {label}
      </p>
      <p className="mt-3 text-3xl font-semibold text-gray-900">{value}</p>
    </div>
  );
}

function normalizeProduct(product: RawProduct): DashboardProduct | null {
  if (!product?.name) {
    return null;
  }

  const categoryKey = (product.category ?? 'misc').toLowerCase();
  const category =
    CATEGORY_LABELS[categoryKey] ?? capitalizeFirstLetter(categoryKey);
  const variant = deriveVariant(product);
  const sizeLabel = deriveSize(product);
  const typeLabel = deriveTypeLabel(product);
  const href = normalizeHref(product.detailUrl);
  const imageUrl = normalizeImage(product.imageUrl);
  const idValue = product.id ?? product.name;

  return {
    id: `${categoryKey}-${idValue}`,
    name: product.name,
    brand: product.brand ?? 'Unknown',
    category,
    variant,
    sizeLabel,
    typeLabel,
    imageUrl,
    href,
  };
}

function deriveVariant(product: RawProduct): string {
  if (product.size) return product.size;
  if (product.tip) return product.tip;
  if (product.grammage) return `${product.grammage} gr`;
  return '—';
}

function deriveSize(product: RawProduct): string {
  if (product.size) return product.size;
  if (product.grammage) return `${product.grammage} gr`;
  return '—';
}

function deriveTypeLabel(product: RawProduct): string {
  if (product.type) return product.type;
  if (product.tip) return product.tip;
  if (product.category) return capitalizeFirstLetter(product.category);
  return '—';
}

function normalizeHref(detailUrl?: string): string {
  if (!detailUrl || detailUrl.length === 0) {
    return '#';
  }
  if (
    detailUrl.startsWith('http://') ||
    detailUrl.startsWith('https://') ||
    detailUrl.startsWith('/products')
  ) {
    return detailUrl;
  }
  if (detailUrl.startsWith('/')) {
    return `/products${detailUrl}`;
  }
  return `/products/${detailUrl}`;
}

function capitalizeFirstLetter(value: string) {
  if (!value) return 'Misc';
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function normalizeImage(imageUrl?: string): string {
  if (!imageUrl || imageUrl.length === 0) {
    return '/Logo.png';
  }
  if (imageUrl.startsWith('http')) {
    return imageUrl;
  }
  if (!imageUrl.startsWith('/')) {
    return `/${imageUrl}`;
  }
  return imageUrl;
}

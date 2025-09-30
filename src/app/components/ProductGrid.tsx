import ProductCard from './ProductCard';
import styles from './ProductGrid.module.css';
// Store all product data in an array of objects
const products = [
  {
    title: 'CAGS',
    subtitle: 'ROLLING PAPERS',
    link: '/products/papers',
    description: 'High-quality rolling papers made from natural fibers. Smooth burn, eco-friendly, and customizable for B2B wholesale distributors and private label brands.',
    productImg: '/rollingpaper.png',
  },
  {
    title: 'CAGS',
    subtitle: 'CIGARETTE TUBES',
    link: '/products/tubes',
    description: 'Premium cigarette tubes built with durable filters and smooth-burning paper. Offered in multiple formats, ideal for distributors, wholesalers, and private label brands.',
    productImg: '/cigarettetubes.png',
  },
  {
    title: 'CAGS',
    subtitle: 'SHISHA TOBACCO',
    link: '/products/tobacco',
    description: 'Premium shisha tobacco crafted for rich flavor and thick smoke. Available in diverse blends, perfect for B2B wholesale, duty free, and private label brands.',
    productImg: '/tobacco.png',
  },
  {
    title: 'CAGS',
    subtitle: 'WATERPIPE TOBACCO',
    link: 'http://www.my10bak.com/',
    description: "Exquisite waterpipe tobacco, offered in a wide array of popular and exotic flavors, it's the ideal choice for B2B wholesale, duty-free markets, and private label brands.",
    productImg: '/waterpipetobacco.png',
    isExternal: true, // Mark this link as external
  },
];

const ProductGrid = () => {
  return (
    <div className={styles.pageSection}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {products.map((product, index) => (
            <ProductCard
              key={index}
              title={product.title}
              subtitle={product.subtitle}
              link={product.link}
              description={product.description}
              productImg={product.productImg}
              isExternal={product.isExternal}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductGrid;
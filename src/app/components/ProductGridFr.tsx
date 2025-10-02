import ProductCard from './ProductCard';
import styles from './ProductGrid.module.css';

// Store all product data in an array of objects
const products = [
  
  {
    title: 'CAGS',
    subtitle: '  Papiers à Rouler',
    link: '/products/productsFr/papers',
    description: 'Découvrez notre large gamme de papiers à rouler de haute qualité des meilleures marques telles que CRP, Watson et Sir Badger.',
    productImg: '/rollingpaper.png',
  },
  {
    title: 'CAGS',
    subtitle: 'Tubes à Cigarettes',
    description: 'Découvrez notre sélection de tubes à cigarettes de haute qualité, conçus pour offrir une expérience de fumage fluide et agréable.',
    link: '/products/productsFr/tubes',
    productImg: '/cigarettetubes.png',
  },
  {
    title: 'CAGS',
    subtitle: 'TABAC',
    description: 'Profitez d\'une variété de tabacs fins, soigneusement sélectionnés pour satisfaire les goûts des fumeurs exigeants.',
    link: '/products/productsFr/tobacco',
    productImg: '/tobacco.png',
  },
  {
    title: 'CAGS',
    subtitle: 'Tabac à Narguilé',
    link: 'http://www.my10bak.com/',
    description: 'Découvrez notre large gamme d\'accessoires de fumer, des briquets élégants aux boîtes de conservation du tabac, pour compléter votre expérience.',
    productImg: '/waterpipetobacco.png',
    isExternal: true, // Mark this link as external
  },
];

const ProductGridFr = () => {
  return (
    <div className={styles.pageSection}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {products.map((product, index) => (
            <ProductCard
              key={index}
              title={product.title}
              subtitle={product.subtitle}
              description={product.description}
              link={product.link}
              productImg={product.productImg}
              isExternal={product.isExternal}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductGridFr;
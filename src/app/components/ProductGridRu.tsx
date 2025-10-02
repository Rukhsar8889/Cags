import ProductCard from './ProductCard';
import styles from './ProductGrid.module.css';

// Store all product data in an array of objects
const products = [
  
  {
    title: 'CAGS',
    subtitle: 'Бумага для самокруток',
    link: '/products/productsRu/papers',
    description: 'Просмотрите наш широкий ассортимент высококачественной бумаги для самокруток от лучших брендов, таких как CRP, Watson и Sir Badger.',
    productImg: '/rollingpaper.png',
  },
  {
    title: 'CAGS',
    subtitle: 'Сигаретные гильзы',
    link: '/products/productsRu/tubes',
    description : 'Откройте для себя нашу тщательно подобранную коллекцию высококачественных сигаретных гильз, разработанных для обеспечения плавного и приятного курения.',
    productImg: '/cigarettetubes.png',
  },
  {
    title: 'CAGS',
    subtitle: 'Табак',
    description: 'Наслаждайтесь разнообразием изысканного табака, тщательно отобранного, чтобы удовлетворить вкусы требовательных курильщиков.',
    link: '/products/productsRu/tobacco',
    productImg: '/tobacco.png',
  },
  {
    title: 'CAGS',
    subtitle: ' Табак для кальянов',
    link: 'http://www.my10bak.com/',
    description: 'Откройте для себя наш широкий ассортимент аксессуаров для курения, от стильных зажигалок до коробок для хранения табака, чтобы дополнить ваш опыт.',
    productImg: '/waterpipetobacco.png',
    isExternal: true, // Mark this link as external
  },
];

const ProductGridRu = () => {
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

export default ProductGridRu;
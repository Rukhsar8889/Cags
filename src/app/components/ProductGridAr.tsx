import ProductCard from './ProductCard';
import styles from './ProductGrid.module.css';

// Store all product data in an array of objects
const products = [
  
  {
    title: 'CAGS',
    subtitle: ' أوراق الل ',
    link: '/products/productsAr/papers',
    description: 'تصفحوا تشكيلتنا الواسعة من ورق اللف عالي الجودة من أفضل الماركات مثل سي آر بي، واتسون، وسير بادجر.',
    productImg: '/rollingpaper.png',
  },
  {
    title: 'CAGS',
    subtitle: 'نابيب السجائ ',
    description: 'اكتشفوا مجموعتنا المختارة من أنابيب السجائر عالية الجودة، المصممة لتوفير تجربة تدخين سلسة وممتعة.',
    link: '/products/productsAr/tubes',
    productImg: '/cigarettetubes.png',
  },
  {
    title: 'CAGS',
    subtitle: 'التبغ',
    description: 'استمتعوا بتشكيلة متنوعة من التبغ الفاخر، المختار بعناية لتلبية أذواق المدخنين المميزين.',
    link: '/products/productsAr/tobacco',
    productImg: '/tobacco.png',
  },
  {
    title: 'CAGS',
    subtitle: 'الإكسسوارات',
    description: 'اكتشفوا مجموعتنا الواسعة من إكسسوارات التدخين، من ولاعات أنيقة إلى صناديق حفظ التبغ، لتكمل تجربتكم.',
    link: 'http://www.my10bak.com/',
    productImg: '/waterpipetobacco.png',
    isExternal: true, // Mark this link as external
  },
];

const ProductGridAr = () => {
  return (
    <div className={styles.pageSection}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {products.map((product, index) => (
            <ProductCard
              key={index}
              title={product.title}
              description={product.description}
              subtitle={product.subtitle}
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

export default ProductGridAr;
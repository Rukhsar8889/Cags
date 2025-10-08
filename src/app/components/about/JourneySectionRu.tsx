import Image from 'next/image';
import styles from './JourneySection.module.css';


const JourneySection = () => {
  return (
    <div className={styles.pageSection}>
      <div className={styles.containerFluid}>
        <div className={styles.grid}>
          {/* Left Column: Text Content */}
          <div className={styles.textContainer}>
            <h1>
              <b>Следуйте</b><br />
              <span className={styles.fontLight}>Наш замечательный путь</span>
            </h1>
            <div className={styles.line}></div>
            <p className={styles.paragraph}>
            Откройте для себя CAGS, семейный табачный бренд с богатым наследием и стремлением к совершенству. Оцените наши современные производственные мощности, инновации и удовлетворенность клиентов. Присоединяйтесь к нашему пути по формированию будущего табачной индустрии вместе с брендом, которому доверяют и который предпочитают.
</p>
          </div>

          {/* Right Column: Image */}
          <div className={styles.imageContainer}>
            <Image
              src="/about/4204f3afad75491bb45f78b21a62dc6f.png"
              alt="Remarkable Journey visual"
              width={800} // Original image width
              height={600} // Original image height
              style={{ width: '100%', height: 'auto' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default JourneySection;
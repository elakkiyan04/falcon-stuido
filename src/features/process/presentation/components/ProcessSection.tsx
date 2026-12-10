import Image from 'next/image';
import { PROCESS_INTRO, PROCESS_STEPS } from '../../infrastructure/process.data';
import styles from './ProcessSection.module.css';

export function ProcessSection() {
  return (
    <section id="process" aria-labelledby="process-heading" className={styles.section}>
      <div className="container-editorial">
        <div className={styles.header} data-aos="fade-up">
          <h2 id="process-heading" className={styles.heading}>
            THE PROCESS
          </h2>
          <p className={styles.intro}>{PROCESS_INTRO}</p>
        </div>
      </div>

      <div className={styles.stepsStage}>
        <div className={styles.horizontalGuide} aria-hidden="true" />

        <div className={`container-editorial ${styles.grid}`}>
          {PROCESS_STEPS.map((step, index) => (
            <div
              key={step.number}
              className={styles.stepCard}
              data-aos="fade-up"
              data-aos-delay={String((index + 1) * 100)}
            >
              <span className={styles.stepNumber} aria-hidden="true">
                {step.number}
              </span>

              <div className={styles.imageWrapper}>
                <Image
                  src={step.imageSrc}
                  alt={step.imageAlt}
                  fill
                  quality={95}
                  sizes="(max-width: 768px) 100vw, 30vw"
                  className={styles.image}
                  style={{ objectPosition: step.objectPosition }}
                />
              </div>

              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepDescription}>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

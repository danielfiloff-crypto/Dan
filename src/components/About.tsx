import { useTranslation } from 'react-i18next';

export const About = () => {
  const { t } = useTranslation();

  return (
    <section className="about fade-in">
      <h2>{t('aboutTitle')}</h2>
      <div className="about__content">
        <p>{t('aboutText')}</p>
      </div>
    </section>
  );
};
import { useTranslation } from 'react-i18next';

export const Hero = () => {
    const { t } = useTranslation();

    return (
        <section className="hero">
            <div className="hero__container">
                <div className="hero__text">
                    <h1>{t('heroTitle')}</h1>
                    <p className="hero__subtitle">{t('heroSub')}</p>
                </div>
                <div className="hero__visual">
                    <div className="hero__blob"></div>
                    <img src="/me.jpg" alt="Dan" className="hero__image" />
                </div>
            </div>
        </section>
    );
};
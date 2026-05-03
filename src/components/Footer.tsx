import { useTranslation } from 'react-i18next';

export const Footer = () => {
    const { t } = useTranslation();

    return (
        <footer className="footer fade-in">
            <div className="footer__line"></div>
            <div className="footer__container">
                <div className="footer__main">
                    <h3 className="footer__logo">Dan.dev</h3>
                    <p className="footer__text">{t('footerText')}</p>
                </div>

                <div className="footer__contact">
                    <span className="footer__label">{t('footerCall')}</span>
                    <div className="footer__links">
                        <a href="https://t.me/danchysh" target="_blank" rel="noreferrer">Telegram</a>
                        <a href="https://github.com" target="_blank" rel="noreferrer">GitHub</a>
                        <a href="mailto:daniel.filoff@gmail.com">Email</a>
                    </div>
                </div>
            </div>
            <div className="footer__bottom">
                <p>© {new Date().getFullYear()} — Built with React & TypeScript</p>
            </div>
        </footer>
    );
};

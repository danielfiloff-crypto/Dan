import { useTranslation } from 'react-i18next';

export const Skills = () => {
    const { t } = useTranslation();
    const skills = ["HTML", "CSS", "SCSS", "JavaScript", "TypeScript", "React", "GIT"];

    return (
        <section className="skills-section fade-in">
            <h2>{t('skillsTitle')}</h2>
            <ul className="skills-section__list">
                {skills.map((skill, index) => (
                    <li key={index} className="skills-section__item">{skill}</li>
                ))}
            </ul>
        </section>
    );
};
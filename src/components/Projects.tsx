import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

interface Repo {
    id: number;
    name: string;
    description: string | null;
    html_url: string;
    language: string;
}

export const Projects = () => {
    const { t } = useTranslation();
    const [repos, setRepos] = useState<Repo[]>([]);

    useEffect(() => {
        fetch('https://api.github.com/users/danielfiloff-crypto/repos')
            .then(response => response.json())
            .then((data: Repo[]) => {
                setRepos(data);
            })
            .catch(err => console.error(err));
    }, []);

    return (
        <section className="projects fade-in">
            <h2>{t('projectsTitle')}</h2>
            <div className="projects__grid">
                {repos.map(repo => (
                    <div key={repo.id} className="project-card">
                        <h3>{repo.name}</h3>
                        <p>{repo.description || t('noDesc')}</p>
                        {repo.language && <span className="project-card__lang">{repo.language}</span>}
                        <a href={repo.html_url} target="_blank" rel="noreferrer">{t('openRepo')}</a>
                    </div>
                ))}
            </div>
        </section>
    );
};
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
    ru: {
        translation: {
            heroTitle: "Привет, я Дан! 👋",
            heroSub: "Мне 14 лет, я начинающий фронтенд-разработчик.",
            skillsTitle: "Мои навыки:",
            projectsTitle: "Мои проекты на GitHub",
            openRepo: "Открыть код",
            noDesc: "Нет описания",
            aboutTitle: "Путь в IT",
            aboutText: "Я начал увлекаться программированием, потому что мне нравится создавать вещи, которыми могут пользоваться люди со всего мира. Сейчас я фокусируюсь на React и TypeScript, чтобы делать интерфейсы быстрыми и удобными. В будущем планирую изучить Fullstack разработку.",
            footerText: "Создаю современные интерфейсы. Всегда открыт к новым идеям.",
            footerCall: "Связаться со мной"
        }
    },
    en: {
        translation: {
            heroTitle: "Hi, I'm Dan! 👋",
            heroSub: "I'm 14 years old, a beginner frontend developer.",
            skillsTitle: "My skills:",
            projectsTitle: "My GitHub Projects",
            openRepo: "Open Repo",
            noDesc: "No description",
            aboutTitle: "My IT Journey",
            aboutText: "I started programming because I love building things that people all over the world can use. Currently, I'm focusing on React and TypeScript to make interfaces fast and user-friendly. In the future, I plan to dive into Fullstack development.",
            footerText: "Building modern interfaces. Always open to new ideas.",
            footerCall: "Let's connect"
        }
    }
};

i18n.use(initReactI18next).init({
    resources,
    lng: 'ru',
    interpolation: { escapeValue: false }
});

export default i18n;
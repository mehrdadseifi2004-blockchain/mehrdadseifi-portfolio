import React from "react";
import '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faReact, faDocker, faPython } from '@fortawesome/free-brands-svg-icons';
import Chip from '@mui/material/Chip';
import '../assets/styles/Expertise.scss';
import { Language } from "../types/language";

const labelsFirst = [
    "CTO at KRNT-Coin",
    "Python",
    "Rust(Programming Language)",
    "Go",
    "Solidity",
    "MQL",
    "PHP",
    "TypeScript",
    "JavaScript",
    "Node.js",
    "React.js",
    "Next.js",
    "REST APIs",
    "Tailwind CSS",
    "Telegram Bot Development",
    "MongoDB",
    "SQL",
    "PostgreSQL",
    "Postman",
    "cryptography",
    "Decentralized Applications(DApps)",
    "Smart Contracts"
];

const labelsSecond = [
    "Git",
    "GitHub Actions",
    "Docker",
    "Vercel",
    "Netlify",
    "AI Developer",
    "N8N Automation",
    "Linux"
];

const labelsThird = [
    "OpenAI",
    "Gemini",
    "Claude",
    "LLM Integrations",
    "AI Agents",
    "Prompt Engineering",
    "N8N Automation",
    "Python AI",
    "LangChain",
    "Cursor",
    "Cloud"
];

const content = {
    en: {
        heading: 'Expertise',
        techStackLabel: 'Tech stack:',
        cards: [
            {
                title: 'Senior Blockchain & Full-Stack Developer',
                description: 'Blockchain developer specializing in Decentralized Applications (DApps) and Smart Contracts using Solidity. Experienced in building secure, audited smart contracts and full-stack web3 applications with React.js, Next.js, Node.js, and TypeScript. Proficient in cryptography, Telegram bot development, backend systems (Python/PHP), and integrating blockchain solutions with modern frontends (Tailwind CSS).',
            },
            {
                title: 'DevOps & Automation',
                description: 'Once the application is built, I help clients set up DevOps testing, CI/CD pipelines, and deployment automation to support the successful Go-Live.',
            },
            {
                title: 'AI & Automation Engineer',
                description: 'Building AI-powered applications and automation workflows using Large Language Models (LLMs), AI Agents, Prompt Engineering, Python AI applications, and N8N automation. Experienced in integrating AI capabilities into production-grade software products and business processes.',
            },
        ],
    },
    fa: {
        heading: 'تخصص‌ها',
        techStackLabel: 'پشته فناوری:',
        cards: [
            {
                title: 'توسعه‌دهنده ارشد بلاک‌چین و فول‌استک',
                description: 'توسعه‌دهنده بلاک‌چین با تمرکز بر ساخت اپلیکیشن‌های غیرمتمرکز (DApp) و قراردادهای هوشمند با Solidity. تجربه در پیاده‌سازی قراردادهای امن و ممیزی‌شده و همچنین اپلیکیشن‌های کامل وب۳ با React.js، Next.js، Node.js و TypeScript. مسلط به رمزنگاری، ساخت ربات تلگرام، بک‌اند‌های Python/PHP و اتصال راهکارهای بلاک‌چینی به رابط‌های مدرن (Tailwind CSS).',
            },
            {
                title: 'دواپس و اتوماسیون',
                description: 'پس از توسعه محصول، فرایندهای تست، CI/CD و استقرار خودکار را طراحی می‌کنم تا محصول با کمترین ریسک و بالاترین کیفیت به مرحله اجرا برسد.',
            },
            {
                title: 'هوش مصنوعی مولد و LLM',
                description: 'برای همگام ماندن با بازار، جدیدترین مدل‌های هوش مصنوعی را در پروژه‌ها به‌کار می‌گیرم و راهکارهای سازمانی مبتنی بر GenAI می‌سازم تا تصمیم‌گیری هوشمند تسهیل شود.',
            },
        ],
    },
};

interface ExpertiseProps {
    language: Language;
}

function Expertise({ language }: ExpertiseProps) {
    const copy = content[language];
    return (
    <div className="container" id="expertise">
        <div className="skills-container">
            <h1>{copy.heading}</h1>
            <div className="skills-grid">
                <div className="skill">
                    <FontAwesomeIcon icon={faReact} size="3x"/>
                    <h3>{copy.cards[0].title}</h3>
                    <p>{copy.cards[0].description}</p>
                    <div className="flex-chips">
                        <span className="chip-title">{copy.techStackLabel}</span>
                        {labelsFirst.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>

                <div className="skill">
                    <FontAwesomeIcon icon={faDocker} size="3x"/>
                    <h3>{copy.cards[1].title}</h3>
                    <p>{copy.cards[1].description}</p>
                    <div className="flex-chips">
                        <span className="chip-title">{copy.techStackLabel}</span>
                        {labelsSecond.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>

                <div className="skill">
                    <FontAwesomeIcon icon={faPython} size="3x"/>
                    <h3>{copy.cards[2].title}</h3>
                    <p>{copy.cards[2].description}</p>
                    <div className="flex-chips">
                        <span className="chip-title">{copy.techStackLabel}</span>
                        {labelsThird.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    </div>
    );
}

export default Expertise;
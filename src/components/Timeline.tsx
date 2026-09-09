import React from "react";
import '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBriefcase } from '@fortawesome/free-solid-svg-icons';
import { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { VerticalTimeline, VerticalTimelineElement }  from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import '../assets/styles/Timeline.scss'
import { Language } from "../types/language";

const heading = {
  en: 'Career History',
  fa: 'سوابق کاری',
};

type EntryContent = {
  date: string;
  title: string;
  subtitle: string;
  description: string;
};

interface TimelineEntry {
  icon: IconDefinition;
  en: EntryContent;
  fa: EntryContent;
}

const entries: TimelineEntry[] = [
  {
    icon: faBriefcase,
    en: {
      date: '2018 - Present',
      title: 'Blockchain & Full-Stack Developer',
      subtitle: 'Freelance / Remote (Tehran, Iran)',
      description: 'Developing Decentralized Applications (DApps) and Smart Contracts with Solidity. Integrating blockchain solutions with React.js, Next.js, Node.js, and TypeScript frontends. Expertise in cryptography, Telegram bot development, and secure Web3 deployments.',
    },
    fa: {
      date: '۲۰۱۸',
      title: 'توسعه‌دهنده بلاک‌چین و فول‌استک',
      subtitle: 'فریلنس / ریموت (تهران، ایران)',
      description: 'توسعه و استقرار اپلیکیشن‌های غیرمتمرکز و قراردادهای هوشمند با Solidity و اتصال آن‌ها به رابط‌های React، Next، Node و TypeScript. مسلط به رمزنگاری، ربات تلگرام و پیاده‌سازی امن وب۳.',
    },
  },
  {
    icon: faBriefcase,
    en: {
      date: '2020',
      title: 'Full-Stack Developer',
      subtitle: 'Remote / Various Projects',
      description: 'Built scalable web applications using React, Node.js, Python, and PHP. Managed databases with SQL and PostgreSQL, tested APIs via Postman, and optimized UIs with Tailwind CSS. Contributed to full SDLC, from design to deployment.',
    },
    fa: {
      date: '۲۰۲۰',
      title: 'توسعه‌دهنده فول‌استک',
      subtitle: 'ریموت / پروژه‌های مختلف',
      description: 'توسعه اپلیکیشن‌های مقیاس‌پذیر با React، Node.js، Python و PHP. مدیریت دیتابیس با SQL و PostgreSQL، تست API با Postman و بهینه‌سازی رابط‌ها با Tailwind. حضور در کل چرخه توسعه نرم‌افزار.',
    },
  },
  {
    icon: faBriefcase,
    en: {
      date: '2021',
      title: 'Software Engineering Intern',
      subtitle: 'Tech Startup / Tehran, Iran',
      description: 'Supported full-stack development with JavaScript, TypeScript, and MQL scripting. Assisted in backend services using PHP and Python, and gained experience in agile teams, version control, and basic automation.',
    },
    fa: {
      date: '۲۰۲۱',
      title: 'کارآموز مهندسی نرم‌افزار',
      subtitle: 'استارتاپ فناوری / تهران، ایران',
      description: 'حمایت از تیم فول‌استک با JavaScript، TypeScript و MQL، همکاری در بک‌اند‌های PHP و Python و کسب تجربه در تیم‌های اجایل و کنترل نسخه.',
    },
  },
  {
    icon: faBriefcase,
    en: {
      date: '2020',
      title: 'Data Analyst Intern',
      subtitle: 'Remote / International Project (UEA)',
      description: 'Analyzed data using SQL on PostgreSQL, developed Python scripts for automation and statistical analysis. Focused on data governance, processing large datasets, and generating insights for business decisions.',
    },
    fa: {
      date: '۲۰۲۰',
      title: 'کارآموز تحلیل داده',
      subtitle: 'پروژه بین‌المللی / ریموت (UEA)',
      description: 'تحلیل داده با SQL و PostgreSQL، نگارش اسکریپت‌های Python برای اتوماسیون و تحلیل آماری، تمرکز بر حاکمیت داده و استخراج بینش برای تصمیم‌سازی.',
    },
  },
];

interface TimelineProps {
  language: Language;
}

function Timeline({ language }: TimelineProps) {
  return (
    <div id="history">
      <div className="items-container">
        <h1>{heading[language]}</h1>
        <VerticalTimeline>
          {entries.map((entry, index) => (
            <VerticalTimelineElement
              key={index}
              className="vertical-timeline-element--work"
              contentStyle={{ background: 'white', color: 'rgb(39, 40, 34)' }}
              contentArrowStyle={{ borderRight: '7px solid  white' }}
              date={entry[language].date}
              iconStyle={{ background: '#5000ca', color: 'rgb(39, 40, 34)' }}
              icon={<FontAwesomeIcon icon={entry.icon} />}
            >
              <h3 className="vertical-timeline-element-title">{entry[language].title}</h3>
              <h4 className="vertical-timeline-element-subtitle">{entry[language].subtitle}</h4>
              <p>
                {entry[language].description}
              </p>
            </VerticalTimelineElement>
          ))}
        </VerticalTimeline>
      </div>
    </div>
  );
}

export default Timeline;
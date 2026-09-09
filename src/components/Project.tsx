import React from "react";
// import mock01 from '../assets/images/mock01.png';
// import mock02 from '../assets/images/mock02.png';
// import mock03 from '../assets/images/mock03.png';
// import mock04 from '../assets/images/mock04.png';
// import mock05 from '../assets/images/mock05.png';
// import mock06 from '../assets/images/mock06.png';
// import mock07 from '../assets/images/mock07.png';
// import mock08 from '../assets/images/mock08.png';
// import mock09 from '../assets/images/mock09.png';
// import mock10 from '../assets/images/mock10.png';
import sarraff from '../assets/images/sarraff.png';
import krnt from '../assets/images/krnt.png';
import electroniro from '../assets/images/electroniro.png';
import akahareb from '../assets/images/akahareb.png';
import akatizz from '../assets/images/akatizz.png';
import coinmarket from '../assets/images/coinmarket.png';
import bscscan from '../assets/images/bscscan.png';
import '../assets/styles/Project.scss';
import { Language } from "../types/language";

const heading = {
    en: 'Personal Projects',
    fa: 'پروژه‌های شخصی',
};

type ProjectCard = {
    id: string;
    title: string;
    link: string;
    image: string;
    description: {
        en: string;
        fa: string;
    };
};

const projectCards: ProjectCard[] = [
    {
        id: 'sarraff',
        title: 'sarraff.in',
        link: 'https://sarraff.in/',
        image: sarraff,
        description: {
            en: 'A DeFi platform on Binance Smart Chain focused on providing liquidity and minting for the KRNT token (paired with WBNB). Users can swap, add/remove liquidity, mint new tokens, and view real-time price charts.',
            fa: 'یک پلتفرم دیفای بر بستر بایننس اسمارت چین که روی تأمین نقدینگی و مینت توکن KRNT (جفت‌شده با WBNB) تمرکز دارد. کاربران می‌توانند سواپ کنند، نقدینگی را اضافه/خارج کنند، توکن جدید بسازند و نمودار قیمت لحظه‌ای ببینند.',
        },
    },
    {
        id: 'krnt',
        title: 'Karnet Investments',
        link: 'https://krnt.in/',
        image: krnt,
        description: {
            en: 'Karnet Investment — a platform that connects investors with profitable business ideas that lack funding or resources, aiming to create a secure environment for collaborative investment and project development.',
            fa: 'کارنت اینوستمنت بستری برای اتصال سرمایه‌گذاران به ایده‌های سودآوری است که منابع کافی ندارند و محیطی امن برای سرمایه‌گذاری مشارکتی و توسعه پروژه فراهم می‌کند.',
        },
    },
    // {
    //     id: 'parssekke',
    //     title: 'parssekke.ir',
    //     link: 'https://parssekke.ir',
    //     image: parssekke,
    //     description: {
    //         en: 'Parssekke.ir is an online store specializing in the sale of Parsian gold coins. It offers seamless online purchasing with secure delivery options upon customer request, catering to buyers seeking authentic gold investments with convenient shipping across Iran.',
    //         fa: 'فروشگاه اینترنتی پارس‌سکه که تخصص آن فروش سکه‌های طلای پارسیان است. امکان خرید آنلاین با ارسال امن به درخواست مشتری را فراهم می‌کند و پاسخگوی خریداران به‌دنبال سرمایه‌گذاری مطمئن در سراسر ایران است.',
    //     },
    // },

    {
        id: 'electroniro',
        title: 'electroniro.ir',
        link: 'https://electroniro.ir',
        image: electroniro,
        description: {
            en: 'Electroniro.ir is the official website of an engineering company with over four decades of experience in industrial electrical systems. The company specializes in electrical panel manufacturing, industrial automation, electrical installations, and engineering services, serving major industries in Iran and neighboring countries.',
            fa: 'وب‌سایت رسمی شرکت فنی و مهندسی الکترونیروکار با بیش از چهار دهه تجربه در صنعت برق است. این شرکت در زمینه طراحی و ساخت تابلوهای برق صنعتی، اتوماسیون صنعتی، اجرای تأسیسات الکتریکی و خدمات مهندسی فعالیت دارد و پروژه‌های متعددی را در ایران و کشورهای همسایه اجرا کرده است.',
        },
    },

    {
        id: 'akahareb',
        title: 'akahareb.ir',
        link: 'https://www.akahareb.ir',
        image: akahareb,
        description: {
          en: 'A personal artist website for HAREB, an independent rap artist from Mashhad, Iran. The website presents HAREB’s artistic identity, music releases, official music videos, visual work, and social platforms through a dark, cinematic and minimalist experience.',
          fa: 'وب‌سایت شخصی و رسمی HAREB، رپ‌آرتیست مستقل از مشهد ایران است. این وب‌سایت هویت هنری، آثار و موزیک‌های منتشرشده، موزیک‌ویدئوها، محتوای بصری و شبکه‌های اجتماعی HAREB را در قالب تجربه‌ای مینیمال، تاریک و سینمایی معرفی می‌کند.'
        },
      },

      {
        id: 'akatizz',
        title: 'akatizz.ir',
        link: 'https://www.akatizz.ir',
        image: akatizz,
        description: {
          en: 'TIZZ builds his world around trap, raw emotion and the energy of the streets — blending heavy production with a dark, modern visual language.',
          fa: 'TIZZ دنیای خودش را حول ترپ، احساسات خام و انرژی خیابان‌ها می‌سازد؛ ترکیبی از پروداکشن سنگین، فضای تاریک و زبانی مدرن که موسیقی و تصویر را به یک هویت واحد تبدیل می‌کند.'
        },
      },

    {
        id: 'token',
        title: 'Token Development',
        link: 'https://dex.coinmarketcap.com/token/bsc/0xa0dcd9f952842e2e2e5e5441cc50007d169ace5b/',
        image: coinmarket,
        description: {
            en: 'Developed and deployed KRNT, a fully featured BEP-20 token on Binance Smart Chain.Mint/Burn/Pausable Dynamic tax & anti-dump mechanics Auto-liquidity + reflection rewards Audited, verified on BscScan Live on PancakeSwap, listed on CoinMarketCap & CoinGecko CMC: KRNT on BSC. Real-world example of secure, production-ready token design and DeFi integration. Ready to use as-is in your portfolio!',
            fa: 'توسعه و استقرار توکن KRNT بر بستر BSC با تمام قابلیت‌های BEP-20: امکان مینت، سوزاندن و توقف، مالیات پویا و ضد دامپ، تولید خودکار نقدینگی و پاداش بازتاب. قرارداد ممیزی و در BscScan تأیید شده، هم‌اکنون روی PancakeSwap فعال و در CoinMarketCap و CoinGecko فهرست شده است؛ نمونه‌ای واقعی از طراحی توکن امن و آماده بهره‌برداری.',
        },
    },
    {
        id: 'blockchain',
        title: 'Blockchain Development',
        link: 'https://bscscan.com/address/0xA0dcd9f952842E2e2e5E5441CC50007d169AcE5B',
        image: bscscan,
        description: {
            en: 'Designed and deployed KRNT, a production-grade BEP-20 token on Binance Smart Chain from scratch. Key features implemented: Full BEP-20 compliance (Mintable, Burnable, Pausable) Dynamic transaction tax & anti-dump protection Auto-liquidity generation + reflection rewards to holders Secure, audited & verified contract. Successfully listed on PancakeSwap, CoinMarketCap, and CoinGecko, Live on DEX: CoinMarketCap. Real-world proof of end-to-end blockchain development: secure smart contracts, tokenomics design, and DeFi ecosystem integration.',
            fa: 'طراحی و استقرار کامل توکن KRNT به‌عنوان یک توکن BEP-20 آماده تولید بر بستر BSC از صفر. شامل تمام استانداردها (قابل مینت/سوزاندن/توقف)، مالیات پویا، ضد دامپ، نقدینگی خودکار و پاداش به هولدرها. قرارداد ممیزی شده و در PancakeSwap، CoinMarketCap و CoinGecko فهرست شده است؛ نشان‌دهنده تسلط بر توسعه بلاک‌چین از طراحی توکن تا یکپارچه‌سازی با اکوسیستم دیفای.',
        },
    },
];

interface ProjectProps {
    language: Language;
}

function Project({ language }: ProjectProps) {
    return(
    <div className="projects-container" id="projects">
        <h1>{heading[language]}</h1>
        <div className="projects-grid">
            {projectCards.map((project) => (
                <div className="project" key={project.id}>
                    <a href={project.link} target="_blank" rel="noreferrer"><img src={project.image} className="zoom" alt="thumbnail" width="100%"/></a>
                    <a href={project.link} target="_blank" rel="noreferrer"><h2>{project.title}</h2></a>
                    <p>{project.description[language]}</p>
                </div>
            ))}
            {/* <div className="project">
                <a href="https://www.byuh.edu/covid-19-case-management" target="_blank" rel="noreferrer"><img src={mock05} className="zoom" alt="thumbnail" width="100%"/></a>
                <a href="https://www.byuh.edu/covid-19-case-management" target="_blank" rel="noreferrer"><h2>COVID-19 Case Management</h2></a>
                <p>Built official charts for COVID/vaccination tracking for an educational institution using JavaScript and the Google Sheets API v4. The dashboard served the university's leadership in their decision-making processes.</p>
            </div> */}
            {/* <div className="project">
                <a href="https://github.com/yujisatojr/multi-reg-analysis" target="_blank" rel="noreferrer"><img src={mock04} className="zoom" alt="thumbnail" width="100%"/></a>
                <a href="https://github.com/yujisatojr/multi-reg-analysis" target="_blank" rel="noreferrer"><h2>Multiple Regression Property Analysis</h2></a>
                <p>Analyzed the real estate market in Japan and predicted property prices by implementing statistical methods such as OLS and multi-regression analysis. This project leveraged Python and various libraries such as Pandas, NumPy, Matplotlib, and Scikit-Learn.</p>
            </div> */}
            {/* <div className="project">
                <a href="https://holokai.byuh.edu/programs-of-study" target="_blank" rel="noreferrer"><img src={mock03} className="zoom" alt="thumbnail" width="100%"/></a>
                <a href="https://holokai.byuh.edu/programs-of-study" target="_blank" rel="noreferrer"><h2>Programs of Study</h2></a>
                <p>Designed and developed a custom component for a CMS-based platform (e.g., 'Brightspot') using Java, Handlebars, and LESS. University students can find their majors of interest through this module.</p>
            </div> */}
            {/* <div className="project">
                <a href="https://hookele.byuh.edu/transfer-evaluation-guidelines-and-matrix" target="_blank" rel="noreferrer"><img src={mock02} className="zoom" alt="thumbnail" width="100%"/></a>
                <a href="https://hookele.byuh.edu/transfer-evaluation-guidelines-and-matrix" target="_blank" rel="noreferrer"><h2>Transfer Evaluation Matrix</h2></a>
                <p>Created an interactive CSV table generator with Java, Handlebars, and LESS. This project helps transfer students to quickly identify eligible credits.</p>
            </div> */}
            {/* <div className="project">
                <a href="https://github.com/yujisatojr/submeowrine" target="_blank" rel="noreferrer"><img src={mock01} className="zoom" alt="thumbnail" width="100%"/></a>
                <a href="https://github.com/yujisatojr/submeowrine" target="_blank" rel="noreferrer"><h2>Submeowrine</h2></a>
                <p>Developed and released an Android mobile application using Java and Android Studio that runs a 2D shooting game.</p>
            </div> */}
        </div>
    </div>
    );
}

export default Project;
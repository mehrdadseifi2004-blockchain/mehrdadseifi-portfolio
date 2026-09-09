import React from "react";
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import '../assets/styles/Main.scss';
import { Language } from "../types/language";
import profileMehrdad from "../assets/images/Mehrdad.png";

const content = {
  en: {
    name: 'Mehrdad Seif',
    title: 'Full-Stack & Blockchain Engineer | AI Engineering & Automation | Building Production-Grade AI Agents & Web3 Systems | CTO at KRNT-Coin | Python • Go • Rust • Solidity',
  },
  fa: {
    name: 'مهرداد سیف',
    title: 'توسعه‌دهنده ارشد بلاک‌چین | توسعه دهنده فول استک',
  },
};

interface MainProps {
  language: Language;
}

function Main({ language }: MainProps) {
  const copy = content[language];
  return (
    <div className="container">
      <div className="about-section">
        <div className="image-wrapper">
        <img
  src={profileMehrdad}
  alt="avatar"
  className="w-40 h-40 rounded-full"
/>
          {/* <img src="https://s8.uupload.ir/files/photo_2026-06-01_09-13-00_qg33.jpg" alt="avatar"/> */}
        </div>
        <div className="content">
          <div className="social_icons">
            <a href="https://github.com/mehrdadseifi2004-blockchain" target="_blank" rel="noreferrer"><GitHubIcon/></a>
            <a href="https://www.linkedin.com/in/mehrdad-seifi-23a7b3290/" target="_blank" rel="noreferrer"><LinkedInIcon/></a>
          </div>
          <h1>{copy.name}</h1>
          <p>{copy.title}</p>

          <div className="mobile_social_icons">
            <a href="https://github.com/mehrdadseifi2004-blockchain" target="_blank" rel="noreferrer"><GitHubIcon/></a>
            <a href="https://www.linkedin.com/in/mehrdad-seifi-23a7b3290/" target="_blank" rel="noreferrer"><LinkedInIcon/></a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Main;
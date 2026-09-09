import React from "react";
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import '../assets/styles/Footer.scss'
import { Language } from "../types/language";

const copy = {
  en: 'A portfolio designed & built by Mehrdad Seif with 💜',
  fa: 'این پورتفولیو با عشق توسط مهرداد سیف طراحی و توسعه داده شده است 💜',
};

interface FooterProps {
  language: Language;
}

function Footer({ language }: FooterProps) {
  return (
    <footer>
      <div>
        <a href="https://github.com/mehrdadseifi2004-blockchain" target="_blank" rel="noreferrer"><GitHubIcon/></a>
        <a href="https://www.linkedin.com/in/mehrdad-seifi-23a7b3290/" target="_blank" rel="noreferrer"><LinkedInIcon/></a>
      </div>
      <p>{copy[language]}</p>
    </footer>
  );
}

export default Footer;
import React, { useEffect, useState } from "react";
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import ButtonGroup from '@mui/material/ButtonGroup';
import CssBaseline from '@mui/material/CssBaseline';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import LightModeIcon from '@mui/icons-material/LightMode';
import List from '@mui/material/List';
import ListIcon from '@mui/icons-material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import MenuIcon from '@mui/icons-material/Menu';
import Toolbar from '@mui/material/Toolbar';
import { Language } from "../types/language";

const drawerWidth = 260;
type NavKey = 'expertise' | 'history' | 'projects' | 'contact';

const navStructure: { key: NavKey; target: string }[] = [
  { key: 'expertise', target: 'expertise' },
  { key: 'history', target: 'history' },
  { key: 'projects', target: 'projects' },
  { key: 'contact', target: 'contact' }
];

const navCopy: Record<Language, {
  menu: string;
  languageToggle: string;
  navLabels: Record<NavKey, string>;
  english: string;
  persian: string;
}> = {
  en: {
    menu: 'Menu',
    languageToggle: 'Language toggle',
    navLabels: {
      expertise: 'Expertise',
      history: 'History',
      projects: 'Projects',
      contact: 'Contact',
    },
    english: 'EN',
    persian: 'FA',
  },
  fa: {
    menu: 'منو',
    languageToggle: 'تغییر زبان',
    navLabels: {
      expertise: 'تخصص‌ها',
      history: 'سوابق',
      projects: 'پروژه‌ها',
      contact: 'تماس',
    },
    english: 'انگلیسی',
    persian: 'فارسی',
  },
};

interface NavigationProps {
  parentToChild: { mode: string };
  modeChange: () => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

function Navigation({parentToChild, modeChange, language, onLanguageChange}: NavigationProps) {

  const {mode} = parentToChild;

  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);

  const handleDrawerToggle = () => {
    setMobileOpen((prevState) => !prevState);
  };

  useEffect(() => {
    const handleScroll = () => {
      const navbar = document.getElementById("navigation");
      if (navbar) {
        const scrolled = window.scrollY > navbar.clientHeight;
        setScrolled(scrolled);
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToSection = (section: string) => {
    const targetElement = document.getElementById(section);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    } else {
      console.error(`Element with id "${section}" not found`);
    }
  };

  const localizedNavItems = navStructure.map((item) => ({
    label: navCopy[language].navLabels[item.key],
    target: item.target,
  }));

  const drawer = (
    <Box className="navigation-bar-responsive" onClick={handleDrawerToggle} sx={{ textAlign: 'center' }}>
      <p className="mobile-menu-top"><ListIcon/>{navCopy[language].menu}</p>
      <Divider />
      <List>
        {localizedNavItems.map((item) => (
          <ListItem key={item.target} disablePadding>
            <ListItemButton sx={{ textAlign: 'center' }} onClick={() => scrollToSection(item.target)}>
              <ListItemText primary={item.label} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Box sx={{ mt: 2, display: 'flex', justifyContent: 'center' }} onClick={(event) => event.stopPropagation()}>
        <ButtonGroup variant="outlined" aria-label={navCopy[language].languageToggle}>
          <Button onClick={() => onLanguageChange('en')} variant={language === 'en' ? 'contained' : 'outlined'}>
            {navCopy[language].english}
          </Button>
          <Button onClick={() => onLanguageChange('fa')} variant={language === 'fa' ? 'contained' : 'outlined'}>
            {navCopy[language].persian}
          </Button>
        </ButtonGroup>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      <AppBar component="nav" id="navigation" className={`navbar-fixed-top${scrolled ? ' scrolled' : ''}`}>
        <Toolbar className='navigation-bar'>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { sm: 'none' } }}
          >
            <MenuIcon />
          </IconButton>
          {mode === 'dark' ? (
            <LightModeIcon onClick={() => modeChange()}/>
          ) : (
            <DarkModeIcon onClick={() => modeChange()}/>
          )}
          <ButtonGroup variant="outlined" size="small" aria-label={navCopy[language].languageToggle} sx={{ ml: 2, mr: 2, '& .MuiButton-root': { color: '#fff', borderColor: 'rgba(255,255,255,0.4)' } }}>
            <Button onClick={() => onLanguageChange('en')} variant={language === 'en' ? 'contained' : 'outlined'}>
              EN
            </Button>
            <Button onClick={() => onLanguageChange('fa')} variant={language === 'fa' ? 'contained' : 'outlined'}>
              FA
            </Button>
          </ButtonGroup>
          <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
            {localizedNavItems.map((item) => (
              <Button key={item.target} onClick={() => scrollToSection(item.target)} sx={{ color: '#fff' }}>
                {item.label}
              </Button>
            ))}
          </Box>
        </Toolbar>
      </AppBar>
      <nav>
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true, // Better open performance on mobile.
          }}
          sx={{
            display: { xs: 'block', sm: 'none' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
          }}
        >
          {drawer}
        </Drawer>
      </nav>
    </Box>
  );
}

export default Navigation;
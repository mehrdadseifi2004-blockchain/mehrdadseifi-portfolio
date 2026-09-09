import React, { useRef, useState } from 'react';
import '../assets/styles/Contact.scss';
import emailjs from '@emailjs/browser';  
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import SendIcon from '@mui/icons-material/Send';
import TextField from '@mui/material/TextField';
import { Language } from '../types/language';

const textFieldStyles = {
  '& .MuiInputLabel-root': {
    color: '#050f0b',
  },
  '& .MuiInputLabel-root.Mui-focused': {
    color: '#5000ca',
  },
  '& .MuiOutlinedInput-root': {
    backgroundColor: '#ffffff',
    color: '#050f0b',
    '& fieldset': {
      borderColor: 'rgba(5, 15, 11, 0.3)',
    },
    '&:hover fieldset': {
      borderColor: '#5000ca',
    },
    '&.Mui-focused fieldset': {
      borderColor: '#5000ca',
    },
  },
  '& .MuiInputBase-input': {
    color: '#050f0b',
    WebkitTextFillColor: '#050f0b',
  },
  '& .MuiInputBase-input::placeholder': {
    color: 'rgba(5, 15, 11, 0.6)',
    opacity: 1,
  },
};

const content = {
  en: {
    heading: 'Contact Me',
    description: "Got a project waiting to be realized? Let's collaborate and make it happen!",
    button: 'Send',
    form: {
      name: {
        label: 'Your Name',
        placeholder: "What's your name?",
        helper: 'Please enter your name',
      },
      email: {
        label: 'Email / Phone',
        placeholder: 'How can I reach you?',
        helper: 'Please enter your email or phone number',
      },
      message: {
        label: 'Message',
        placeholder: 'Send me any inquiries or questions',
        helper: 'Please enter the message',
      },
    },
  },
  fa: {
    heading: 'تماس با من',
    description: 'پروژه‌ای در ذهن دارید؟ خوشحال می‌شوم با هم همکاری کنیم و آن را بسازیم.',
    button: 'ارسال',
    form: {
      name: {
        label: 'نام شما',
        placeholder: 'اسمتان چیست؟',
        helper: 'لطفاً نام خود را وارد کنید',
      },
      email: {
        label: 'ایمیل / تلفن',
        placeholder: 'چطور با شما در تماس باشم؟',
        helper: 'لطفاً ایمیل یا شماره تماس را وارد کنید',
      },
      message: {
        label: 'پیام',
        placeholder: 'سوال یا درخواست خود را بنویسید',
        helper: 'لطفاً متن پیام را بنویسید',
      },
    },
  },
};

interface ContactProps {
  language: Language;
}

function Contact({ language }: ContactProps) {
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [message, setMessage] = useState<string>('');

  const [nameError, setNameError] = useState<boolean>(false);
  const [emailError, setEmailError] = useState<boolean>(false);
  const [messageError, setMessageError] = useState<boolean>(false);

  const form = useRef<HTMLFormElement>(null);

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();

    // اعتبارسنجی
    const isNameValid = name.trim() !== '';
    const isEmailValid = email.trim() !== '';
    const isMessageValid = message.trim() !== '';

    setNameError(!isNameValid);
    setEmailError(!isEmailValid);
    setMessageError(!isMessageValid);

    if (!isNameValid || !isEmailValid || !isMessageValid) {
      return;
    }

    // اینجا IDهای خودت را جایگزین کن
    emailjs
      .sendForm(
        'service_1h2sja7',    // ← Service ID خودت
        'template_2ydyg0p',     // ← Template ID خودت
        form.current!, 
        'FZ2dCekqCuHy5KeF1'     // ← Public Key خودت
      )
      .then(
        (result) => {
          console.log('SUCCESS!', result.text);
          // خالی کردن فرم
          setName('');
          setEmail('');
          setMessage('');
        },
        (error) => {
          console.log('FAILED...', error.text);
        }
      );
  };

  const copy = content[language];

  return (
    <div id="contact">
      <div className="items-container">
        <div className="contact_wrapper">
          <h1>{copy.heading}</h1>
          <p>{copy.description}</p>

          <Box
            ref={form}
            component="form"
            noValidate
            autoComplete="off"
            className='contact-form'
            onSubmit={sendEmail}
          >
            <div className='form-flex'>
              <TextField
                required
                variant="outlined"
                name='name'
                label={copy.form.name.label}
                placeholder={copy.form.name.placeholder}
                value={name}
                onChange={(e) => setName(e.target.value)}
                error={nameError}
                helperText={nameError ? copy.form.name.helper : ""}
                sx={textFieldStyles}
              />
              <TextField
                required
                variant="outlined"
                name='email'
                label={copy.form.email.label}
                placeholder={copy.form.email.placeholder}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={emailError}
                helperText={emailError ? copy.form.email.helper : ""}
                sx={textFieldStyles}
              />
            </div>

            <TextField
              required
              variant="outlined"
              name='message'
              label={copy.form.message.label}
              placeholder={copy.form.message.placeholder}
              multiline
              rows={10}
              className="body-form"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              error={messageError}
              helperText={messageError ? copy.form.message.helper : ""}
              sx={textFieldStyles}
            />

            <Button type="submit" variant="contained" endIcon={<SendIcon />}>
              {copy.button}
            </Button>
          </Box>
        </div>
      </div>
    </div>
  );
}

export default Contact;
import "./Contact.css";
import { GoMail } from "react-icons/go";
import { FaGithub, FaTelegram } from "react-icons/fa";
import type { ReactNode } from "react";

import { useState, useEffect} from "react";
import type { SubmitEvent } from "react";

interface ContactLinks {
  id: number;
  name: string;
  link: string;
  icon: ReactNode;
}


export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState(() => {
    return localStorage.getItem("contactMessage") || "";
  });

  // Xeta mesajlari
  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [messageError, setMessageError] = useState("");

 
  useEffect(() => {
    localStorage.setItem("contactMessage", message)
  }, [message]);

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    let inputError = false;

    setNameError("");
    setEmailError("");
    setMessageError("");

    if (name.trim() === "") {
      setNameError("Adınızı daxil edin");
      inputError = true;
    }

    if (email.trim() === "") {
      setEmailError("Emailinizi daxil edin");
      inputError = true;
    }

    if (message.trim() === "" || message.trim().length < 10) {
      setMessageError("Mesaj ən azı 10 simvol olmalıdır");
      inputError = true;
    }

    if (inputError) {
      return;
    }

    console.log(`Name : ${name},\nEmail: ${email},\nMessage: ${message}`);
    setName("");
    setEmail("");
    setMessage("");
    localStorage.removeItem("contactMessage");
  };
  const contactLinks: ContactLinks[] = [
    {
      id: 1,
      name: "Email",
      link: "mailto:bayramof.official@gmail.com",
      icon: <GoMail />,
    },
    {
      id: 2,
      name: "GitHub",
      link: "https://github.com/anar-bayramov",
      icon: <FaGithub />,
    },
    {
      id: 3,
      name: "Telegram",
      link: "https://t.me/+994552929502",
      icon: <FaTelegram />,
    },
  ];

  return (
    <section id="contact" className="contact-section">
      <h1>Əlaqə</h1>

      <div className="contact-container">
        {/* Sol Hisse */}
        <div className="contact-text">
          <h3 className="contact-title">Birlikdə İşləyək</h3>
          <p className="contact-description">
            Məhsulunuzu inkişaf etdirmək, yeni rəqəmsal həllər qurmaq və ya
            komandanıza dəstək olmaq üçün əlaqə saxlaya bilərsiniz. Layihə
            tələblərini və vaxt çərçivəsini bölüşün, detalları birlikdə müzakirə
            edək.
          </p>
          <div className="sosial-links">
            {contactLinks.map((item) => (
              <a key={item.id} href={item.link} target="_blank">
                {item.icon}
                {item.name}
              </a>
            ))}
          </div>
        </div>

        {/* Sag Hisse */}
        <div className="contact-form">
          <h2>Bizə Yazın</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Ad Soyad</label>
              <input
                id="name"
                type="text"
                placeholder="Anar Bayramov"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                }}
              />
              {nameError && <p className="error-message">{nameError}</p>}
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                placeholder="examle@gmail.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                }}
              />
              {emailError && <p className="error-message">{emailError}</p>}
            </div>
            <div className="form-group">
              <label htmlFor="message">Mesajınız</label>
              <textarea
                id="message"
                placeholder="Mesajınız..."
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                }}
              />
              {messageError && <p className="error-message">{messageError}</p>}
            </div>
            <button type="submit">Göndər</button>
          </form>
        </div>
      </div>
    </section>
  );
}
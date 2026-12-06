import { FaGithub, FaTelegram } from "react-icons/fa";
import { GoMail } from "react-icons/go";
import { HiOutlineLocationMarker } from "react-icons/hi";
import { useRef, type ReactNode, useState} from "react";
import "./Footer.css";

interface SosialLinks {
  id: number;
  link: string;
  icon: ReactNode;
}

interface FooterCloumn {
  id: number;
  link: string;
  label: string;
}

interface FooterLinks {
  id: number;
  label: string;
  link: string;
}

export default function Footer() {
  const links: SosialLinks[] = [
    {
      id: 1,
      link: "mailto:bayramof.official@gmail.com",
      icon: <GoMail />,
    },
    {
      id: 2,
      link: "https://github.com/anar-bayramov",
      icon: <FaGithub />,
    },
    {
      id: 3,
      link: "https://t.me/+994552929502",
      icon: <FaTelegram />,
    },
  ];

  const footerColumn: FooterCloumn[] = [
    { id: 1, label: "Frontend Development", link: "#about" },
    { id: 2, label: "Responsive Design", link: "#about" },
    { id: 3, label: "UI/UX Implementation", link: "#about" },
  ];

  const footerLinks: FooterLinks[] = [
    { id: 1, label: "Ana Səhifə", link: "#home" },
    { id: 2, label: "Haqqımda", link: "#about" },
    { id: 3, label: "Layihələr", link: "#projects" },
    { id: 4, label: "Əlaqə", link: "#contact" },
  ];

  const [copied, setCopied] = useState(false);
  const inputRef = useRef(null);
  
  const handleCopy = () => {
    navigator.clipboard.writeText("bayramof.official@gmail.com");
    setCopied(true)
    setTimeout(() => {
      setCopied(false);
    }, 1000);
  };
  return (
    <footer className="footer-section">
      <div className="footer-container">
        {/* Sol hisse haqqinda */}
        <div className="footer-brand">
          <h1>Anar Bayramov</h1>
          <h2>Full Stack Developer</h2>
          <p className="footer-bio">
            İstifadəçi dostu, müasir və responsiv veb tətbiqləri hazırlayıram.
            İdeyaları real layihələrə çevirmək üçün həmişə hazıram.
          </p>
          <div className="footer-status">
            <span className="status-dot"></span>
            <span>İş üçün açıqdır</span>
          </div>
        </div>

        {/* Linkler */}

        <div className="footer-links">
          <h3>Xidmətlər</h3>
          <ul>
            {footerColumn.map((item) => (
              <li key={item.id}>
                <a href={item.link}>{item.label}</a>
              </li>
            ))}
          </ul>
        </div>

        
        <div className="footer-links">
          <h3>Keçidlər</h3>
          <ul>
            {footerLinks.map((item) => (
              <li key={item.id}>
                <a href={item.link}>{item.label}</a>
              </li>
            ))}
          </ul>
        </div>

          {/* Contact */}
        <div className="footer-contact">
          <h3>Əlaqə</h3>
          <div className="footer-location">
            <HiOutlineLocationMarker />
            <span>Bakı, Azərbaycan</span>
          </div>

          <div className="email-copy">
            <input
              className="copy-input"
              type="email"
              value={"bayramof.official@gmail.com"}
              readOnly
              ref={inputRef}
            />
            <button onClick={handleCopy} className="copy-btn">
              {copied ? "Kopyalandı" : "Kopyala"}
            </button>
          </div>

          {/* Sosial Links */}
          <div className="social-icons">
            {links.map((item) => (
              <a
                key={item.id}
                href={item.link}
                target="_blank"
                rel="noreferrer"
              >
                {item.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Alt Xətt */}
      <div className="footer-bottom">
        <div className="line"></div>
        <div className="footer-copyright">
          <p>
            © {new Date().getFullYear()} Anar Bayramov. Bütün hüquqlar qorunur.
          </p>
        </div>
      </div>
    </footer>
  );
}

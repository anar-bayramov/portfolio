import { GoArrowDown } from "react-icons/go";
import "./Home.css";

export default function Home() {
  return (
    <section id="home" className="home-section">
      <div className="home-context">
        <div className="home-text">
          {/* Əsas başlıq hissəsi */}
          <h2 className="greeting">
            Salam, Mən <br />
            <span className="ad">Anar Bayramov</span>
          </h2>

          <h2 className="job-title">Full Stack Developer</h2>

          <p>
            Veb texnologiyalarına olan marağım məni daim yeni biliklər əldə
            etməyə və özümü inkişaf etdirməyə sövq edir. Müasir veb tətbiqlərin
            hazırlanması, istifadəçi təcrübəsinin yaxşılaşdırılması və
            funksional layihələrin yaradılması ilə maraqlanıram. Əsas məqsədim
            biliklərimi real layihələrdə tətbiq etmək, innovativ həllər
            hazırlamaq və proqramlaşdırma sahəsində davamlı inkişaf etməkdir.
          </p>

          <div className="home-buttons">
            <a href="#projects">Layihələr</a>
            <a href="#contact">Əlaqə</a>
          </div>
        </div>

        <a href="#about" className="scroll-arrow" aria-label="Aşağı sürüşdür">
          <GoArrowDown />
        </a>
      </div>
    </section>
  );
}

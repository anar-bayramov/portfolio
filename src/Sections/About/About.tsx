import "./About.css";

function About() {
  const skills: string[] = [
    "HTML5",
    "CSS3",
    "Tailwindcss",
    "JavaScript",
    "React",
    "TypeScript",
    "Next.js",
    "UI/UX",
  ];

  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <div className="about-text">
          <h2>Haqqımda</h2>
          <p>
            Salam! Mən Anar Bayramov, veb texnologiyalarına və müasir proqram
            təminatının hazırlanmasına maraq göstərən Full Stack Developerəm.
            Əsas diqqətimi funksional, responsiv və istifadəçi təcrübəsini ön
            planda tutan veb tətbiqlərin hazırlanmasına yönəldirəm.
          </p>
          <p>
            Proqramlaşdırmada mənim üçün ən maraqlı məqam mürəkkəb problemlərə
            effektiv həll yolları tapmaq və yaradıcı ideyaları real layihələrə
            çevirməkdir. Daim yeni texnologiyalar öyrənir, mövcud biliklərimi
            təkmilləşdirir və həm frontend, həm də backend sahəsində
            bacarıqlarımı inkişaf etdirirəm.
          </p>
        </div>

        <div className="about-skills">
          <h2>Bacarıqlarım</h2>
          <div className="skills-grid">
            <ul>
              {skills.map((list, index) => (
                <li key={index}>{list}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;

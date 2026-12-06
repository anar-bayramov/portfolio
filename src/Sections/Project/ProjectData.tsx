import CardPhoto from "../../image/Student-list.webp";
import JokePhoto from "../../image/Random Joke.webp";

interface ProjeCard {
  id: number;
  title: string;
  photo: string;
  description: string;
  technologies: string[];
  url: string;
  live?: string
}
export const projectData: ProjeCard[] = [
  {
    id: 1,
    title: "Tələbə siyahısı",
    photo: CardPhoto,
    description: `"Tələbə Siyahısı" — React ilə hazırlanmış sadə və funksional tətbiq. İstifadəçi input sahəsinə tələbənin adını yazaraq siyahıya əlavə edə, həmçinin lazım olmayan tələbələri silə bilər. Tətbiq useState hook-u ilə vəziyyətin idarə olunmasını, siyahının dinamik render edilməsini və boş siyahı halının göstərilməsini nümayiş etdirir.`,
    technologies: ["React", "JavaScript", "Css"],
    url: "https://github.com/anar-bayramov/FS48/tree/main/React/student-list",
  },
  {
    id: 2,
    title: "Zarafat yarat",
    photo: JokePhoto,
    description: `Random Joke Generator: React, useState və useEffect istifadə edərək JokeAPI-dən təsadüfi zarafatlar çəkən interaktiv tətbiq. Asinxron məlumat çəkmə, yüklənmə/xəta vəziyyətlərinin idarəsi və şərti render (conditional rendering) bacarıqlarını nümayiş etdirir. Mövcud xətaları idarə etmək üçün ignore bayraqı (flag) ilə yaddaş sızmasının (memory leak) qarşısı alınıb.`,
    technologies: ["React", "JavaScript","REST API"],
    url: "https://github.com/anar-bayramov/FS48/tree/main/React/effect",
    live: "https://joke-silk-alpha.vercel.app/",
  },
];

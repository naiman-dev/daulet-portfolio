import React from "react";
import { createRoot } from "react-dom/client";
import { Shell, useRoute, useStore, state, ArrowUpRight } from "./ui";
import { github, pages, contacts } from "./contacts";
import "@fontsource-variable/unbounded";
function App() {
  const [en, E] = useStore("en", false),
    t = (a, b) => (en ? b : a),
    [mobile, M] = state(false),
    r = useRoute(),
    [page, id] = r.split("/");
  document.documentElement.lang = en ? "en" : "ru";
  const projects = [
    [
      "Alatau",
      "alatau-restaurant",
      t("Ресторан современной казахской кухни", "Contemporary Kazakh dining"),
      t(
        "Дать гостю выбрать блюдо и забронировать стол на родном языке.",
        "Let guests explore dishes and reserve a table in their own language.",
      ),
      t(
        "Три языка, поиск по составу, избранное, доступность столов по времени Алматы.",
        "Three languages, ingredient search, favourites and table availability in Almaty time.",
      ),
      t(
        "Вместо длинной анкеты гость сначала выбирает дату и зону. Прошедшие часы исключаются, а перед сохранением можно сверить все поля.",
        "Guests choose the date and room first. Past slots disappear and a review step catches mistakes before saving.",
      ),
    ],
    [
      "TechStore.kz",
      "techstore-kz",
      t("Магазин техники и сборка ПК", "Hardware store and PC builder"),
      t(
        "Помочь собрать совместимый компьютер в пределах бюджета.",
        "Help customers select compatible components within budget.",
      ),
      t(
        "65 товаров, сравнение, корзина, промокод, история заказов.",
        "65 products, comparison, cart, promo code and order history.",
      ),
      t(
        "Проверка шести ограничений объясняет конфликт при выборе детали. Стоимость и нагрузка пересчитываются сразу, совместимая сборка добавляется целиком.",
        "Six checks explain conflicts as parts change. Price and power update immediately and the entire compatible build moves to the cart together.",
      ),
    ],
    [
      "Qurylys Group",
      "qurylys-group",
      t("Каталог домов и смета", "House catalogue and estimate"),
      t(
        "Показать, как материалы и площадь влияют на бюджет.",
        "Explain how materials and floor area affect costs.",
      ),
      t(
        "12 проектов, фильтры, сравнение, калькулятор и PDF.",
        "12 concepts, filtering, comparison, calculator and PDF.",
      ),
      t(
        "Девять шагов разделяют решения о конструкции и отделке. Смета сохраняет выбор в браузере и показывает долю каждой статьи расходов.",
        "Nine steps separate structural choices from finishing options. The estimate persists locally and shows the share of each expense.",
      ),
    ],
  ];
  const work = t("Проекты", "Work"),
    about = t("Обо мне", "About"),
    contact = t("Контакты", "Contact");
  const list = (
    <section>
      <small>01 / Concept projects</small>
      <h2>{work}</h2>
      {projects.map(([name, slug, desc], i) => (
        <a key={slug} className="project" href={"#case/" + i}>
          <img loading="lazy" src={i + "desktop.webp"} alt={name} />
          <div>
            <small>0{i + 1} / DEMO</small>
            <h3>
              {name} <ArrowUpRight />
            </h3>
            {desc}
          </div>
        </a>
      ))}
    </section>
  );
  const bio = (
    <section>
      <small>02 / Almaty, Kazakhstan</small>
      <h2>{about}</h2>
      <p>
        {t(
          "Я Даулет, веб-разработчик из Алматы. Создаю интерфейсы, пишу серверную логику и автоматизирую обработку заявок.",
          "I’m Daulet, a web developer based in Almaty. I build interfaces, write server logic and automate lead handling.",
        )}
      </p>
      <h3>{t("Технологии", "Technology")}</h3>
      <p>
        React · TypeScript · Vite · Node.js · Cloudflare Workers · Playwright
      </p>
      <h3>{t("Услуги", "Services")}</h3>
      {["Frontend Development", "Backend Development", "Automation"].map(
        (s, i) => (
          <div className="line" key={s}>
            {s} /{" "}
            {t(
              [
                "Адаптивные сайты и магазины",
                "API и формы заявок",
                "Telegram, email и CI/CD",
              ][i],
              [
                "Responsive websites and stores",
                "APIs and lead forms",
                "Telegram, email and CI/CD",
              ][i],
            )}
          </div>
        ),
      )}
      <h3>{t("Процесс", "Process")}</h3>
      {t(
        "Бриф → Макет → Разработка → Тестирование → Запуск",
        "Brief → Design → Development → QA → Launch",
      )}
    </section>
  );
  const links = (
    <section>
      <h2>{contact}</h2>
      <a className="cta" href={github}>
        GitHub / naiman-dev <ArrowUpRight />
      </a>
      {Object.entries(contacts)
        .filter(([, v]) => v)
        .map(([k, v]) => (
          <a key={k} href={v}>
            {k}
          </a>
        ))}
    </section>
  );
  function detail([name, slug, desc, goal, features, solution]) {
    return (
      <section>
        <a href="#work">← {work}</a>
        <h1>{name}</h1>
        <p>Concept Project / {desc}</p>
        <div className="row">
          <button aria-pressed={!mobile} onClick={() => M(false)}>
            Desktop
          </button>
          <button
            aria-label="Mobile"
            aria-pressed={mobile}
            onClick={() => M(true)}
          >
            Mobile
          </button>
        </div>
        <img
          className={mobile ? "phone" : "screen"}
          src={id + (mobile ? "mobile" : "desktop") + ".webp"}
          alt={name}
        />
        <div className="split">
          <div>
            <h3>{t("Задача", "Goal")}</h3>
            <p>{goal}</p>
            <p>{features}</p>
          </div>
          <div>
            <h3>{t("Решение", "Solution")}</h3>
            <p>{solution}</p>React · TypeScript · Vite · Playwright{" "}
            {id === "2" && "· jsPDF"}
          </div>
        </div>
        <div className="row">
          <a className="cta" href={pages + slug + "/"}>
            Live Demo ↗
          </a>
          <a href={github + "/" + slug}>GitHub ↗</a>
        </div>
      </section>
    );
  }
  const home = (
    <>
      <div className="hero">
        <small>Web Developer　 /　 Almaty, KZ</small>
        <h1>
          Daulet
          <br />
          Daurenuly<span>.</span>
        </h1>
        <div className="row">
          <a href="#work" className="cta">
            {work} ↓
          </a>
          Frontend　/　Backend　/　Automation
        </div>
      </div>
      <div className="strip">
        {projects.map(([name], i) => (
          <a key={name} href={"#case/" + i}>
            <img src={i + "desktop.webp"} alt={name} />
          </a>
        ))}
      </div>
      {list}
      {bio}
      {links}
    </>
  );
  return (
    <Shell
      r={r}
      theme
      brand="D / D"
      links={{ work, about, contacts: contact }}
      actions={
        <button aria-label="Language" onClick={() => E(!en)}>
          {en ? "RU" : "EN"}
        </button>
      }
      footer="Daulet Daurenuly / Almaty"
    >
      {page === "case" && projects[id]
        ? detail(projects[id])
        : { home, work: list, about: bio, contacts: links }[page]}
    </Shell>
  );
}
createRoot(document.getElementById("root")).render(<App />);

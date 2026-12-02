<script setup lang="ts">
import {
  ArrowRight,
  ArrowUpRight,
  Github,
  Instagram,
  Linkedin,
} from 'lucide-vue-next';

const projects = [
  {
    name: 'Apptime',
    description: 'Crie um site para seu negócio e coloque suas ideias no ar.',
    href: 'https://apptime.com.br/?utm_source=andre',
    image:
      'https://storage.googleapis.com/storage.apptime.app/public/artifacts/qzmYBLPDFygkgz6ymYTf/imgHd.png',
    tone: 'apptime',
  },
  {
    name: 'Cathedra',
    description: 'Um espaço para conhecer, estudar e aprofundar a fé católica.',
    href: 'https://cathedra.cc/?utm_source=andre',
    image:
      'https://storage.googleapis.com/storage.apptime.app/public/artifacts/eD1peP2LPrgmIWDqFySj/imgHd.png',
    tone: 'cathedra',
  },
  {
    name: 'Kipflow',
    description: 'Crie posts, imagens, vídeos e outros materiais.',
    href: 'https://kipflow.ai/?utm_source=andre',
    image:
      'https://storage.googleapis.com/storage.apptime.app/public/artifacts/TbGETcrCDgV1g1xnTLXA/imgHd.png',
    tone: 'kipflow',
  },
  {
    name: 'Foco Station',
    description: 'Estudos e conteúdo profundo com IA como copiloto.',
    href: 'https://focostation.com/?utm_source=andre',
    image: '/images/foco-station.png',
    tone: 'foco',
  },
];

const socials = [
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/andre-lima-inacio/',
    icon: Linkedin,
  },
  { name: 'GitHub', href: 'https://github.com/iAnd1710', icon: Github },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/andre.limaa_/',
    icon: Instagram,
  },
];

const portrait =
  'https://storage.googleapis.com/storage.apptime.app/public/artifacts/fXsPxaoXOmJf50SoWRAw/imgHd.png';
</script>

<template>
  <main class="personal-site">
    <div class="ambient" aria-hidden="true"></div>
    <SpaceSky />

    <div class="page-shell">
      <nav class="quick-links" aria-label="Acesso rápido">
        <a href="#projects-title">Projetos <ArrowRight :size="14" aria-hidden="true" /></a>
        <a href="#social-links">Redes sociais <ArrowRight :size="14" aria-hidden="true" /></a>
        <a href="#cathedra">Conheça a Cathedra <ArrowRight :size="14" aria-hidden="true" /></a>
      </nav>
      <section id="top" class="hero" aria-labelledby="hero-title">
        <div class="hero-main">
          <p class="hero-intro">Olá, eu sou André.</p>
          <h1 id="hero-title">
            Ideias em movimento,<br /><em>com propósito.</em>
          </h1>
          <p class="hero-copy">
            Antes do ChatGPT, desenvolvemos um carro autônomo com IA que venceu
            uma competição promovida pela Intel. Essa vontade de transformar
            ideias em produtos me levou a cofundar a Apptime, apoiada pelo
            Google. Fora do trabalho, sigo em busca de conhecimento, fé e boas
            experiências.
          </p>
          <div class="hero-actions">
            <p class="offer-copy">Na Apptime, criamos plataformas de IA com a sua marca para você oferecer e vender ao seu público ou usar no seu negócio.</p>
            <NuxtLink class="primary-cta" to="/captura">Quero minha plataforma de IA <ArrowRight :size="19" aria-hidden="true" /></NuxtLink>
          </div>
        </div>
        <div class="hero-profile">
          <img class="hero-portrait" :src="portrait" alt="Retrato de André" />
          <div class="profile-caption">
            <span>André</span>
            <p>Eng. Mecatrônica (FIAP) · Pós em Data Analytics</p>
            <p class="experience-proof">+300 clientes no digital</p>
          </div>
        </div>
      </section>

      <section class="projects" aria-labelledby="projects-title">
        <div class="section-heading">
          <div>
            <p class="section-kicker">UM POUCO DO QUE FAÇO</p>
            <h2 id="projects-title">Plataformas que estamos construindo<span>.</span></h2>
          </div>
          <p class="section-note">
            Produtos que estou construindo<br />com pessoas incríveis.
          </p>
        </div>

        <div class="project-list">
          <a
            v-for="project in projects"
            :key="project.name"
            class="project-card"
            :class="`project-${project.tone}`"
            :href="project.href"
            target="_blank"
            rel="noreferrer"
          >
            <span class="project-logo-wrap">
              <img
                class="project-logo"
                :src="project.image"
                :alt="`Logo ${project.name}`"
                loading="lazy"
              />
            </span>
            <span class="project-text">
              <span class="project-name">{{ project.name }}</span>
              <span class="project-description">{{ project.description }}</span>
            </span>
            <span class="project-arrow" aria-hidden="true"
              ><ArrowUpRight :size="21" :stroke-width="1.6"
            /></span>
          </a>
        </div>
      </section>

      <section id="cathedra" class="solutions" aria-labelledby="solutions-title">
        <div class="solutions-intro">
          <h2 id="solutions-title">Da nossa tecnologia para <em>a sua ideia.</em></h2>
          <p>A Cathedra nasceu da tecnologia da Apptime para um propósito próprio: apresentar os fundamentos da fé católica de forma clara.</p>
        </div>
        <div class="case-detail">
          <a class="case-project" href="https://cathedra.cc/?utm_source=andre" target="_blank" rel="noreferrer">
            <img :src="projects[1].image" alt="" width="64" height="64" />
            <span><strong>Cathedra</strong><small>Uma ideia própria, com tecnologia da Apptime.</small></span>
            <ArrowUpRight :size="20" aria-hidden="true" />
          </a>
          <p>Assim como construímos a Cathedra, podemos conversar sobre uma plataforma de IA com a identidade e a proposta do seu negócio.</p>
          <p>Você traz a ideia e o público que deseja atender. Nós avaliamos como adaptar a plataforma para essa necessidade.</p>
          <NuxtLink class="case-cta" to="/captura">Conversar sobre minha ideia <ArrowRight :size="16" aria-hidden="true" /></NuxtLink>
        </div>
      </section>

      <footer class="footer">
        <div id="social-links" class="socials" aria-label="Redes sociais">
          <a
            v-for="social in socials"
            :key="social.name"
            :href="social.href"
            target="_blank"
            rel="noreferrer"
          >
            <component :is="social.icon" :size="17" :stroke-width="1.6" />
            <span>{{ social.name }}</span>
          </a>
        </div>
        <div class="footer-bottom">
          <a
            class="made-with"
            href="https://kipflow.ai/?utm_source=andre"
            target="_blank"
            rel="noreferrer"
          >
            Feito com <span>Kipflow</span
            ><ArrowUpRight :size="13" :stroke-width="1.7" />
          </a>
          <span class="motto">✳ &nbsp; AD MAIOREM DEI GLORIAM</span>
        </div>
      </footer>
    </div>
  </main>
</template>

<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500;1,600&display=swap');

:root {
  color-scheme: dark;
}
* {
  box-sizing: border-box;
}
html {
  scroll-behavior: smooth;
}
body {
  margin: 0;
  background: #070b10;
  color: #f3f0e9;
  font-family: 'DM Sans', sans-serif;
}
a {
  color: inherit;
}
.personal-site {
  position: relative;
  min-height: 100vh;
  overflow: hidden;
  isolation: isolate;
  background: #070b10;
}
.ambient {
  position: absolute;
  z-index: -1;
  inset: 0 0 auto;
  height: 980px;
  background:
    linear-gradient(
      180deg,
      rgba(5, 9, 14, 0.32) 0%,
      rgba(5, 9, 14, 0.52) 43%,
      #070b10 99%
    ),
    url('/images/night-lake.png') center 38% / cover no-repeat;
  opacity: 0.76;
}
.ambient::after {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(
    ellipse at 50% 18%,
    rgba(19, 34, 52, 0.16),
    transparent 57%
  );
}
.page-shell {
  width: min(100% - 64px, 1072px);
  margin: 0 auto;
}
.quick-links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 28px;
  padding: 22px 0 0;
}
.quick-links a {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  min-height: 44px;
  color: #d5d2c9;
  font-size: 13px;
  text-decoration: none;
  transition: color 0.2s;
}
.quick-links a:hover { color: #e7bf71; }
.quick-links svg { color: #d2ae68; }
.secondary-cta, .case-cta {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 40px;
  color: #e6c783;
  font-size: 14px;
  text-decoration: none;
}
.secondary-cta:hover, .case-cta:hover { color: #f3f0e9; }
.solutions {
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: 48px;
  padding: 52px 0 64px;
  border-top: 1px solid rgba(221, 213, 193, 0.18);
}
.solutions-intro h2 {
  max-width: 420px;
  margin: 0;
  font: 500 clamp(28px, 3vw, 38px)/1.18 'Playfair Display', Georgia, serif;
  letter-spacing: -0.025em;
}
.solutions-intro h2 em { color: #d8b873; font-weight: 500; }
.solutions-intro p {
  max-width: 360px;
  margin: 14px 0 0;
  color: #b2b1ad;
  font-size: 14px;
  line-height: 1.6;
}
.case-project { display: flex; align-items: center; gap: 16px; padding-bottom: 18px; border-bottom: 1px solid rgba(221, 213, 193, 0.18); text-decoration: none; }
.case-project img { width: 64px; height: 64px; object-fit: cover; border-radius: 12px; }
.case-project > span { display: grid; flex: 1; gap: 5px; }
.case-project strong { font: 600 24px/1.2 'Playfair Display', Georgia, serif; }
.case-project small { color: #b2b1ad; font-size: 13px; }
.case-project > svg { color: #d2ae68; }
.case-detail p { margin: 18px 0 0; color: #b2b1ad; font-size: 14px; line-height: 1.6; }
.case-cta { margin-top: 10px; }
.section-heading h2 span {
  color: #d7b267;
}
.socials a:hover,
.made-with:hover {
  color: #e7bf71;
}
.hero {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-start;
  text-align: left;
  min-height: 0;
  padding: 58px 0 56px;
  position: relative;
}
.section-kicker,
.motto {
  font-family: 'DM Mono', monospace;
  letter-spacing: 0.15em;
}
.hero-main {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}
.hero-intro {
  margin: 0;
  color: #dec189;
  font-size: 15px;
  font-weight: 600;
}
.hero-profile {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-top: 36px;
}
.hero-portrait {
  width: 112px;
  height: 112px;
  border: 1px solid rgba(221, 213, 193, 0.3);
  border-radius: 50%;
  object-fit: cover;
  object-position: center 30%;
  filter: grayscale(1);
}
.profile-caption span {
  font: 600 22px/1.3 'Playfair Display', Georgia, serif;
}
.profile-caption p {
  margin: 7px 0 0;
  color: #d2ae68;
  font-size: 12px;
  line-height: 1.65;
}
.profile-caption p:first-of-type { white-space: nowrap; }
.product-shot {
  width: min(100%, 780px);
  margin: 20px 0 0;
}
.product-shot a {
  display: block;
  overflow: hidden;
  border: 1px solid rgba(221, 213, 193, 0.22);
  border-radius: 14px;
  background: #121317;
  box-shadow:
    0 24px 60px rgba(0, 0, 0, 0.5),
    0 0 70px rgba(217, 180, 109, 0.1);
  text-decoration: none;
  transition:
    transform 0.2s,
    border-color 0.2s;
}
.product-shot a:hover {
  border-color: rgba(217, 180, 109, 0.8);
}
.shot-bar {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 14px;
  border-bottom: 1px solid rgba(221, 213, 193, 0.12);
  background: #181a20;
}
.shot-bar i {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: rgba(221, 213, 193, 0.24);
}
.shot-bar span {
  margin-left: 8px;
  color: #a9aaa7;
  font:
    12px 'DM Mono',
    monospace;
}
.product-shot img {
  display: block;
  width: 100%;
  height: auto;
}
.product-shot figcaption {
  margin-top: 10px;
  color: #a9aaa7;
  font-size: 12px;
}
.hero h1 {
  max-width: 800px;
  margin: 18px 0 14px;
  font:
    500 clamp(46px, 5.2vw, 68px)/1.08 'Playfair Display',
    Georgia,
    serif;
  letter-spacing: -0.045em;
}
.hero h1 em {
  color: #d8b873;
  font-weight: 500;
}
.hero-copy {
  max-width: 640px;
  margin: 0;
  color: #b2b1ad;
  font-size: 16px;
  line-height: 1.6;
}
.profile-caption .experience-proof {
  margin-top: 5px;
  color: #d2ae68;
  font-size: 13px;
  font-weight: 600;
}
.hero-actions {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
  margin-top: 28px;
}
.offer-copy {
  max-width: 560px;
  margin: 0 0 4px;
  color: #e1d8c4;
  font-size: 15px;
  line-height: 1.6;
}
.primary-cta {
  min-height: 52px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 13px 28px;
  border-radius: 999px;
  background: #d9b46d;
  box-shadow: 0 10px 30px rgba(217, 180, 109, 0.22);
  color: #17140f;
  font-size: 16px;
  font-weight: 600;
  text-decoration: none;
  transition:
    transform 0.2s,
    background 0.2s;
}
.primary-cta:hover {
  transform: translateY(-2px);
  background: #e5c37f;
}
.primary-cta svg {
  transition: transform 0.2s;
}
.primary-cta:hover svg {
  transform: translateX(3px);
}
.cta-note {
  margin: 0;
  color: #a9aaa7;
  font-size: 13px;
  line-height: 1.5;
}
.about {
  min-height: 156px;
  display: flex;
  align-items: center;
  gap: 22px;
  padding: 25px 28px;
  border-top: 1px solid rgba(221, 213, 193, 0.18);
  border-bottom: 1px solid rgba(221, 213, 193, 0.18);
  background: linear-gradient(
    90deg,
    rgba(8, 13, 19, 0.74),
    rgba(8, 13, 19, 0.35)
  );
}
.portrait {
  width: 78px;
  height: 78px;
  flex: 0 0 auto;
  border: 1px solid rgba(221, 213, 193, 0.25);
  border-radius: 50%;
  object-fit: cover;
  object-position: center 30%;
  filter: grayscale(1);
}
.about-copy p {
  margin: 0;
}
.about-name {
  font:
    600 21px/1.3 'Playfair Display',
    Georgia,
    serif;
}
.credentials {
  margin-top: 4px !important;
  color: #d2ae68;
  font:
    12px 'DM Mono',
    monospace;
  letter-spacing: 0.05em;
}
.credentials span {
  padding: 0 3px;
  color: #77766f;
}
.personal-line {
  margin-top: 8px !important;
  color: #aaa9a4;
  font-size: 14px;
  line-height: 1.6;
}
.projects {
  padding: 80px 0 70px;
}
.section-heading {
  display: flex;
  justify-content: space-between;
  align-items: end;
  margin-bottom: 23px;
}
.section-kicker {
  margin: 0 0 10px;
  color: #c3a15f;
  font-size: 12px;
}
.section-heading h2 {
  margin: 0;
  font:
    500 34px/1.2 'Playfair Display',
    Georgia,
    serif;
  letter-spacing: -0.025em;
}
.section-note {
  margin: 0 0 4px;
  color: #888a89;
  font-size: 13px;
  line-height: 1.6;
  text-align: right;
}
.project-list {
  border-top: 1px solid rgba(221, 213, 193, 0.16);
}
.project-card {
  display: grid;
  grid-template-columns: 52px minmax(0, 1fr) 26px;
  align-items: center;
  gap: 17px;
  min-height: 91px;
  padding: 15px 8px;
  border-bottom: 1px solid rgba(221, 213, 193, 0.16);
  text-decoration: none;
  transition:
    background 0.2s,
    padding 0.2s;
}
.project-card:hover {
  padding-right: 2px;
  padding-left: 14px;
  background: rgba(245, 240, 228, 0.045);
}
.project-logo-wrap {
  width: 48px;
  height: 48px;
  display: grid;
  place-items: center;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 12px;
  background: #10161d;
}
.project-logo {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.project-text {
  min-width: 0;
  display: grid;
  gap: 4px;
}
.project-name {
  font:
    600 20px/1.2 'Playfair Display',
    Georgia,
    serif;
}
.project-description {
  overflow: hidden;
  color: #9d9e9c;
  font-size: 14px;
  line-height: 1.5;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.project-arrow {
  color: #c9a65e;
  transition: transform 0.2s;
}
.project-card:hover .project-arrow {
  transform: translate(2px, -2px);
}
.footer {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  padding: 25px 0 29px;
}
.socials {
  width: 100%;
  display: flex;
  justify-content: center;
  gap: 34px;
}
.socials a {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #aaa9a5;
  min-height: 24px;
  font-size: 13px;
  text-decoration: none;
  transition: color 0.2s;
}
.footer-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 34px;
}
.made-with {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: #777b7a;
  min-height: 24px;
  font-size: 12px;
  text-decoration: none;
  transition: color 0.2s;
}
.made-with span {
  color: #c6a35e;
}
.motto {
  color: #bd9d5d;
  font-size: 11px;
}
a:focus-visible {
  outline: 2px solid #e0bd75;
  outline-offset: 4px;
}
@media (min-width: 1000px) {
  .hero {
    flex-direction: row;
    align-items: center;
    gap: 36px;
  }
  .hero-main {
    flex: 1.15 1 0;
    min-width: 0;
  }
  .hero-profile {
    flex: 0.8 1 0;
    flex-direction: column;
    align-items: center;
    margin-top: 0;
    text-align: center;
  }
  .hero-portrait { width: 220px; height: 220px; }
  .hero h1 {
    font-size: clamp(44px, 4.2vw, 56px);
  }
  .product-shot {
    flex: 1 1 0;
    min-width: 0;
    margin-top: 0;
  }
}
@media (max-width: 640px) {
  .hero-profile { align-self: stretch; flex-direction: column; text-align: center; }
  .profile-caption p:first-of-type { font-size: 12px; }
  .page-shell {
    width: min(100% - 36px, 520px);
  }
  .hero {
    min-height: 0;
    padding-top: 48px;
    padding-bottom: 36px;
  }
  .quick-links { gap: 2px 20px; padding-top: 14px; }
  .quick-links a { font-size: 12px; }
  .solutions { grid-template-columns: 1fr; gap: 24px; padding: 38px 0 44px; }
  .hero h1 {
    font-size: clamp(43px, 11vw, 62px);
  }
  .hero-copy {
    max-width: 440px;
    font-size: 15px;
    line-height: 1.5;
  }
  .hero-actions {
    align-self: stretch;
    align-items: stretch;
    margin-top: 22px;
  }
  .primary-cta { padding-inline: 18px; font-size: 14px; text-align: center; }
  .cta-note {
    text-align: center;
  }
  .about {
    min-height: 120px;
    gap: 15px;
    padding: 18px 14px;
  }
  .portrait {
    width: 64px;
    height: 64px;
  }
  .about-name {
    font-size: 18px;
  }
  .credentials {
    line-height: 1.5;
  }
  .personal-line {
    font-size: 13px;
    line-height: 1.55;
  }
  .projects {
    padding: 65px 0 51px;
  }
  .section-heading h2 {
    font-size: 29px;
  }
  .section-note {
    display: none;
  }
  .project-card {
    grid-template-columns: 46px minmax(0, 1fr) 20px;
    gap: 10px;
    min-height: 82px;
    padding: 13px 2px;
  }
  .project-card:hover {
    padding-left: 7px;
  }
  .project-logo-wrap {
    width: 43px;
    height: 43px;
    border-radius: 10px;
  }
  .project-name {
    font-size: 18px;
  }
  .project-description {
    display: -webkit-box;
    overflow: hidden;
    font-size: 13px;
    white-space: normal;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
  }
  .socials {
    gap: 22px;
  }
  .socials a {
    gap: 6px;
    font-size: 12px;
  }
  .footer-bottom {
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 28px;
  }
  .motto {
    font-size: 10px;
    letter-spacing: 0.07em;
  }
}
@media (max-width: 380px) {
  .project-card {
    grid-template-columns: 42px minmax(0, 1fr) 18px;
    gap: 8px;
  }
  .project-logo-wrap {
    width: 40px;
    height: 40px;
  }
}
/* Animações */
.ambient {
  transform-origin: 50% 30%;
  animation: ambient-zoom 36s ease-in-out infinite alternate;
}
.hero h1,
.hero-copy,
.hero-actions,
.hero-profile,
.product-shot,
.about {
  animation: rise 0.8s cubic-bezier(0.2, 0.7, 0.2, 1) both;
}
.hero-copy {
  animation-delay: 0.12s;
}
.hero-actions {
  animation-delay: 0.24s;
}
.product-shot {
  animation-delay: 0.34s;
}
.about {
  animation-delay: 0.46s;
}
.hero h1 em {
  padding: 0 0.08em 0.08em 0;
  background: linear-gradient(
      100deg,
      #d8b873 35%,
      #fff0c9 48%,
      #d8b873 62%
    )
    0 0 / 260% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  -webkit-box-decoration-break: clone;
  box-decoration-break: clone;
  animation: shine 7s ease-in-out infinite;
}
.product-shot a {
  animation: float 8s ease-in-out infinite;
}
.primary-cta {
  position: relative;
  overflow: hidden;
}
.primary-cta::after {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  left: -45%;
  width: 35%;
  background: linear-gradient(
    100deg,
    transparent,
    rgba(255, 255, 255, 0.55),
    transparent
  );
  pointer-events: none;
  animation: sweep 5s ease-in-out 1.6s infinite;
}
@supports (animation-timeline: view()) {
  .section-heading,
  .project-card,
  .footer {
    animation: rise linear both;
    animation-timeline: view();
    animation-range: entry 0% entry 90%;
  }
}
@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(22px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
@keyframes ambient-zoom {
  from {
    transform: scale(1);
  }
  to {
    transform: scale(1.08);
  }
}
@keyframes shine {
  0%,
  45% {
    background-position: 100% 0;
  }
  80%,
  100% {
    background-position: 0 0;
  }
}
@keyframes float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}
@keyframes sweep {
  0% {
    left: -45%;
  }
  30%,
  100% {
    left: 125%;
  }
}
@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
  *,
  *::before,
  *::after {
    transition-duration: 0.01ms !important;
    animation: none !important;
  }
}
</style>

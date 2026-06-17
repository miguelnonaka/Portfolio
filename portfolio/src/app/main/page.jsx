import Image from "next/image";
import styles from "./App.module.css";

const hardSkills = [
  "C",
  "C#",
  "Java",
  "Python",
  "Kotlin",
  "HTML5",
  "CSS3",
  "JavaScript",
  "TypeScript",
  "React",
  "PHP",
  "MySQL",
  "MongoDB",
  "Redis",
  "Cassandra",
  "Unity 2D/3D",
  "Unreal Engine 4",
  "YOLOv8",
  "IBM Watson Assistant",
  "Git",
  "APIs REST",
  "Scrum",
];

const softSkills = [
  "Lideranca",
  "Comunicacao tecnica",
  "Trabalho em equipe",
  "Organizacao",
  "Resolucao de problemas",
  "Pensamento analitico",
  "Proatividade",
  "Aprendizado autodidata",
];

export default function MainPage() {
  return (
    <main className={styles.home}>
      <nav className={styles.nav} aria-label="Navegacao principal">
        <a href="/main#inicio">Miguel Nonaka</a>
        <div>
          <a href="/projetos">Projetos</a>
          <a href="/main#habilidades">Habilidades</a>
          <a href="/main#documentos">Documentos</a>
          <a href="/main#contato">Contato</a>
        </div>
      </nav>

      <section className={styles.hero} id="inicio">
        <Image
          src="/assets/hero-technology.png"
          alt=""
          fill
          priority
          className={styles.heroImage}
        />
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <span className={styles.badge}>
            Desenvolvimento de Software Multiplataforma - FATEC SJC
          </span>
          <h1 className={styles.title}>Miguel Tomio Toledo Nonaka</h1>
          <p className={styles.subtitle}>
            Desenvolvedor de software com interesse em web, APIs REST,
            inteligencia artificial, bancos de dados e experiencias em jogos e
            XR.
          </p>
          <div className={styles.buttons}>
            <a className={styles.primaryButton} href="/projetos">
              Ver projetos
            </a>
            <a className={styles.secondaryButton} href="/main#contato">
              Entrar em contato
            </a>
          </div>
        </div>
      </section>

      <section className={styles.about} id="sobre">
        <div className={styles.sectionHeader}>
          <span>Introducao</span>
          <h2>Trajetoria academica e objetivo profissional</h2>
        </div>
        <div className={styles.aboutGrid}>
          <p>
            Sou estudante de Desenvolvimento de Software Multiplataforma na
            FATEC Sao Jose dos Campos e busco evoluir como desenvolvedor full
            stack, combinando fundamentos de engenharia de software com
            projetos reais, inteligencia artificial e experiencias interativas.
          </p>
          <p>
            Tenho vivencia com desenvolvimento web, APIs, bancos relacionais e
            NoSQL, Unity 2D/3D, C#, Python e visao computacional. Meu foco e
            construir solucoes tecnicas organizadas, colaborativas e alinhadas
            a necessidades praticas.
          </p>
        </div>
      </section>

      <section className={styles.education} id="curriculo">
        <div className={styles.sectionHeader}>
          <span>Curriculo</span>
          <h2>Formacao e experiencia</h2>
        </div>

        <div className={styles.timeline}>
          <article className={styles.timelineItem}>
            <div className={styles.timelineMarker}>01</div>
            <div className={styles.card}>
              <span>2025 - 2027 previsto</span>
              <h3>FATEC Sao Jose dos Campos</h3>
              <p>Desenvolvimento de Software Multiplataforma.</p>
            </div>
          </article>

          <article className={styles.timelineItem}>
            <div className={styles.timelineMarker}>02</div>
            <div className={styles.card}>
              <span>2022 - 2024</span>
              <h3>Colegio Univap</h3>
              <p>Ensino Medio Tecnico em Informatica.</p>
            </div>
          </article>

          <article className={styles.timelineItem}>
            <div className={styles.timelineMarker}>03</div>
            <div className={styles.card}>
              <span>2016 - 2020</span>
              <h3>Super Geeks</h3>
              <p>Curso regular, level game dev advanced.</p>
            </div>
          </article>

          <article className={styles.timelineItem}>
            <div className={styles.timelineMarker}>04</div>
            <div className={styles.card}>
              <span>Outubro de 2023 - abril de 2024</span>
              <h3>MISSIM LTDA - Estagio tecnico</h3>
              <p>
                Programacao e desenvolvimento de software com Unity 3D,
                codigos POO e linguagem C#.
              </p>
            </div>
          </article>

          <article className={styles.timelineItem}>
            <div className={styles.timelineMarker}>05</div>
            <div className={styles.card}>
              <span>Dezembro de 2025 - junho de 2026</span>
              <h3>MISSIM LTDA - Estagio superior</h3>
              <p>
                Desenvolvimento com Unity 3D, testes de aplicacoes e apoio na
                implementacao de modelos e funcoes para o sistema.
              </p>
            </div>
          </article>
        </div>
      </section>

      <section className={styles.projectCallout} id="projetos">
        <div className={styles.sectionHeader}>
          <span>Projetos</span>
          <h2>Projetos academicos e tecnicos em uma pagina dedicada</h2>
        </div>
        <div className={styles.calloutBox}>
          <p>
            A pagina de projetos detalha o contexto, problema, solucao,
            resultados, hard skills e como atuei com soft skills em cada
            entrega.
          </p>
          <a className={styles.primaryButton} href="/projetos">
            Abrir projetos
          </a>
        </div>
      </section>

      <section className={styles.skills} id="habilidades">
        <div className={styles.sectionHeader}>
          <span>Habilidades</span>
          <h2>Competencias tecnicas e comportamentais</h2>
        </div>
        <div className={styles.skillColumns}>
          <div>
            <h3>Hard skills</h3>
            <div className={styles.skillList}>
              {hardSkills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
          <div>
            <h3>Soft skills</h3>
            <div className={styles.skillList}>
              {softSkills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.documents} id="documentos">
        <div className={styles.sectionHeader}>
          <span>Documentos e atividades</span>
          <h2>Materiais academicos, certificados e participacoes</h2>
        </div>

        <div className={styles.documentGrid}>
          <article className={styles.card}>
            <span>Documento</span>
            <h3>Curriculo profissional</h3>
            <p>
              Resumo com formacao, experiencia, competencias tecnicas, idiomas
              e projetos.
            </p>
            <a href="/documents/curriculo-miguel.pdf" target="_blank">
              Abrir PDF
            </a>
          </article>

          <article className={styles.card}>
            <span>Certificacao</span>
            <h3>Deep Learning with Keras 1 & 2</h3>
            <p>
              Cursos Alura voltados a aprendizado profundo e fundamentos de
              redes neurais.
            </p>
          </article>

          <article className={styles.card}>
            <span>Trabalhos academicos</span>
            <h3>TCC e projetos de pesquisa</h3>
            <p>
              Reconhecimento de kanjis com Python, YOLOv8 e aplicacao mobile em
              Kotlin, alem de projetos de visao computacional.
            </p>
          </article>

          <article className={styles.card}>
            <span>Atividades extracurriculares</span>
            <h3>Projetos FATEC e desenvolvimento de jogos</h3>
            <p>
              Participacao em projetos multidisciplinares, organizacao de
              sprints e desenvolvimento continuo de jogos e experiencias XR.
            </p>
          </article>

          <article className={styles.card}>
            <span>Roteiro</span>
            <h3>Portfolio academico digital</h3>
            <p>
              Documento-base usado para estruturar as secoes deste portfolio.
            </p>
            <a
              href="/documents/roteiro-portfolio-design-digital.pdf"
              target="_blank"
            >
              Abrir PDF
            </a>
          </article>
        </div>
      </section>

      <section className={styles.contact} id="contato">
        <div>
          <span>Contato</span>
          <h2>Vamos conversar sobre tecnologia, projetos e oportunidades.</h2>
        </div>
        <div className={styles.contactLinks}>
          <a href="mailto:miguelnonaka@gmail.com">miguelnonaka@gmail.com</a>
          <a href="https://github.com/miguelnonaka" target="_blank">
            github.com/miguelnonaka
          </a>
          <a href="https://linkedin.com/in/miguel-nonaka/" target="_blank">
            linkedin.com/in/miguel-nonaka
          </a>
          <a href="tel:+5512991190146">(12) 99119-0146</a>
        </div>
      </section>
    </main>
  );
}

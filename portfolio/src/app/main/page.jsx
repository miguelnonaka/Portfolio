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
  "OpenCV",
  "PyTorch",
  "CVAT",
  "Flask",
  "IBM Watson Assistant",
  "Git",
  "APIs REST",
  "Scrum",
];

const softSkills = [
  "Liderança",
  "Comunicação técnica",
  "Trabalho em equipe",
  "Organização",
  "Resolução de problemas",
  "Pensamento analítico",
  "Proatividade",
  "Aprendizado autodidata",
];

export default function MainPage() {
  return (
    <main className={styles.home}>
      <nav className={styles.nav} aria-label="Navegação principal">
        <a href="/main#inicio">Miguel Nonaka</a>
        <div>
          <a href="/projetos">Projetos</a>
          <a href="/main#habilidades">Habilidades</a>
          <a href="/main#documentos">Documentos</a>
          <a href="/main#contato">Contato</a>
        </div>
      </nav>

      <section className={styles.hero} id="inicio">
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <h1 className={styles.title}>Miguel Tomio Toledo Nonaka</h1>
          <p className={styles.subtitle}>
            Desenvolvedor de software com interesse em web, APIs REST,
            inteligência artificial, bancos de dados e experiências em jogos e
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
          <span>Introdução</span>
          <h2>Trajetória acadêmica e objetivo profissional</h2>
        </div>
        <div className={styles.aboutGrid}>
          <p>
            Sou estudante de Desenvolvimento de Software Multiplataforma na
            FATEC São José dos Campos e busco evoluir como desenvolvedor full
            stack, combinando fundamentos de engenharia de software com
            projetos reais, inteligência artificial e experiências interativas.
          </p>
          <p>
            Tenho vivência com desenvolvimento web, APIs, bancos relacionais e
            NoSQL, Unity 2D/3D, C#, Python e visão computacional. Meu foco é
            construir soluções técnicas organizadas, colaborativas e alinhadas
            a necessidades práticas.
          </p>
        </div>
      </section>

      <section className={styles.education} id="curriculo">
        <div className={styles.sectionHeader}>
          <span>Currículo</span>
          <h2>Formação e experiência</h2>
        </div>

        <div className={styles.timeline}>
          <article className={styles.timelineItem}>
            <div className={styles.timelineMarker}>01</div>
            <div className={styles.card}>
              <span>2016 - 2020</span>
              <h3>Super Geeks</h3>
              <p>Curso de Game Development, certificado level game dev advanced.</p>
            </div>
          </article>
          
          <article className={styles.timelineItem}>
            <div className={styles.timelineMarker}>02</div>
            <div className={styles.card}>
              <span>2022 - 2024</span>
              <h3>Colégio Univap - Unidade Centro</h3>
              <p>Ensino Médio Técnico em Informática.</p>
            </div>
          </article>
          
          <article className={styles.timelineItem}>
            <div className={styles.timelineMarker}>03</div>
            <div className={styles.card}>
              <span>Outubro de 2023 - abril de 2024</span>
              <h3>MISSIM LTDA - Estágio técnico</h3>
              <p>
                Programação e desenvolvimento de software com Unity 3D,
                códigos POO e linguagem C#.
              </p>
            </div>
          </article>

          <article className={styles.timelineItem}>
            <div className={styles.timelineMarker}>04</div>
            <div className={styles.card}>
              <span>2025 - 2027 previsto</span>
              <h3>FATEC São José dos Campos</h3>
              <p>Cursando em Desenvolvimento de Software Multiplataforma.</p>
            </div>
          </article>

          <article className={styles.timelineItem}>
            <div className={styles.timelineMarker}>05</div>
            <div className={styles.card}>
              <span>Dezembro de 2025 - junho de 2026</span>
              <h3>MISSIM LTDA - Estágio superior</h3>
              <p>
                Desenvolvimento com Unity 3D, testes de aplicações e apoio na
                implementação de modelos e funções para o sistema.
              </p>
            </div>
          </article>
        </div>
      </section>

      <section className={styles.projectCallout} id="projetos">
        <div className={styles.sectionHeader}>
          <span>Projetos</span>
          <h2>Projetos acadêmicos e técnicos em uma página dedicada</h2>
        </div>
        <div className={styles.calloutBox}>
          <p>
            A página de projetos detalha o contexto, problema, solução,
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
          <h2>Competências técnicas e comportamentais</h2>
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
          <h2>Materiais acadêmicos, certificados e participações</h2>
        </div>

        <div className={styles.documentGrid}>
          <article className={styles.card}>
            <span>Documento</span>
            <h3>Currículo profissional</h3>
            <p>
              Resumo com formação, experiência, competências técnicas, idiomas
              e projetos.
            </p>
            <a href="/documents/curriculo-miguel.pdf" target="_blank">
              Abrir PDF
            </a>
          </article>

          <article className={styles.card}>
            <span>Certificaçâo</span>
            <h3>Deep Learning with Keras 1 & 2</h3>
            <p>
              Cursos Alura voltados a aprendizado profundo e fundamentos de
              redes neurais com Keras.
            </p>
              <a href="https://www.alura.com.br/curso-online-deep-learning-introducao-com-keras?srsltid=AfmBOoqUyXTvDeGQQFbvNO4Io6xqa6yD7iK7ALQIFTTSPk_I">
              Abrir na Plataforma Alura
            </a>
          </article>

          <article className={styles.card}>
            <span>Trabalhos acadêmicos</span>
            <h3>TCC e projetos de pesquisa</h3>
            <p>
              Reconhecimento de kanjis com Python, YOLOv8 e aplicação mobile em
              Kotlin, além de projetos de visão computacional com lixo e veículos.
            </p>
          </article>

          <article className={styles.card}>
            <span>Atividades extracurriculares</span>
            <h3>Projetos FATEC e desenvolvimento de jogos</h3>
            <p>
              Participação em projetos multidisciplinares, organização de
              sprints e desenvolvimento contínuo de jogos e experiências XR.
            </p>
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

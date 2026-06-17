import { projects } from "../data/projects";
import styles from "../main/App.module.css";

export const metadata = {
  title: "Projetos | Miguel Nonaka",
  description: "Projetos academicos e tecnicos de Miguel Nonaka",
};

export default function ProjectsPage() {
  return (
    <main className={styles.home}>
      <nav className={styles.nav} aria-label="Navegacao principal">
        <a href="/main#inicio">Miguel Nonaka</a>
        <div>
          <a href="/main">Inicio</a>
          <a href="/main#habilidades">Habilidades</a>
          <a href="/main#documentos">Documentos</a>
          <a href="/main#contato">Contato</a>
        </div>
      </nav>

      <section className={styles.projectsHero}>
        <div className={styles.sectionHeader}>
          <span>Projetos</span>
          <h1>Projetos</h1>
          <p>
            Cada projeto abaixo apresenta contexto, problema, solucao,
            resultados e como participei tecnicamente e comportamentalmente na
            entrega.
          </p>
        </div>
      </section>

      <section className={styles.projectPage}>
        <div className={styles.projectList}>
          {projects.map((project) => (
            <article className={styles.projectCardLarge} key={project.name}>
              <div className={styles.projectHeader}>
                <span>{project.period}</span>
                <h2>{project.name}</h2>
              </div>

              <div className={styles.projectNarrative}>
                <div>
                  <h3>Contexto</h3>
                  <p>{project.context}</p>
                </div>
                <div>
                  <h3>Problema</h3>
                  <p>{project.problem}</p>
                </div>
                <div>
                  <h3>Solucao desenvolvida</h3>
                  <p>{project.solution}</p>
                </div>
                <div>
                  <h3>Minha atuacao</h3>
                  <p>{project.myRole}</p>
                </div>
                <div>
                  <h3>Resultados</h3>
                  <p>{project.results}</p>
                </div>
              </div>

              <div className={styles.skillGroups}>
                <div>
                  <h3>Hard skills</h3>
                  <div className={styles.tags}>
                    {project.hardSkills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <h3>Soft skills</h3>
                  <div className={styles.softTags}>
                    {project.softSkills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

import Image from "next/image";
import styles from "./App.module.css";

export default function Home() {
    return (
        <main className={styles.home}>
            <section className={styles.hero}>
                <div className={styles.heroContent}>
                    <span className={styles.badge}>
                        Desenvolvimento de Software Multiplataforma
                    </span>

                    <h1 className={styles.title}>
                        Miguel Nonaka
                    </h1>

                    <h2 className={styles.subtitle}>
                        Software Developer
                    </h2>

                    <p className={styles.description}>
                        Desenvolvedor focado em aplicações web,
                        APIs REST, bancos de dados e arquitetura
                        de software.
                    </p>

                    <div className={styles.buttons}>
                        <button className={styles.primaryButton}>
                            Ver Projetos
                        </button>

                        <button className={styles.secondaryButton}>
                            Contato
                        </button>
                    </div>
                </div>
            </section>

            <section className={styles.education}>
                <div className={styles.sectionHeader}>
                    <span>Educação</span>
                    <h2>Formação Acadêmica</h2>
                </div>

                <div className={styles.timeline}>

                    {/* FATEC */}

                    <div className={styles.timelineItem}>
                        <div className={styles.contentLeft}>
                            <div className={styles.card}>
                                <h3>FATEC São José dos Campos</h3>

                                <span>2024 - Atual</span>

                                <p>
                                    Desenvolvimento de Software
                                    Multiplataforma
                                </p>
                            </div>
                        </div>

                        <div className={styles.center}>
                            <div className={styles.circle}>
                                <Image
                                    src="/Mrpenis.jpg"
                                    alt="FATEC"
                                    fill
                                    className={styles.logo}
                                />
                            </div>
                        </div>

                        <div></div>
                    </div>

                    {/* ETEC */}

                    <div className={styles.timelineItem}>
                        <div></div>

                        <div className={styles.center}>
                            <div className={styles.circle}>
                                <Image
                                    src="/Mrpenis.jpg"
                                    alt="ETEC"
                                    fill
                                    className={styles.logo}
                                />
                            </div>
                        </div>

                        <div className={styles.contentRight}>
                            <div className={styles.card}>
                                <h3>ETEC</h3>

                                <span>2021 - 2023</span>

                                <p>
                                    Técnico em Informática
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Curso Extra */}

                    <div className={styles.timelineItem}>
                        <div className={styles.contentLeft}>
                            <div className={styles.card}>
                                <h3>Curso Exemplo</h3>

                                <span>2023</span>

                                <p>
                                    Certificação ou curso complementar
                                </p>
                            </div>
                        </div>

                        <div className={styles.center}>
                            <div className={styles.circle}>
                                <Image
                                    src="/Mrpenis.jpg"
                                    alt="Curso"
                                    fill
                                    className={styles.logo}
                                />
                            </div>
                        </div>

                        <div></div>
                    </div>

                </div>
            </section>
        </main>
    );
}
import React, { useEffect, useState } from 'react'
import { getImageUrl } from '../../utils';
import styles from "./Hero.module.css";

export const Hero = () => {
  const [greetings, setGreetings] = useState([{ lang: "en", text: "Hi" }]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    fetch("/api/greetings")
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then(setGreetings)
      .catch(() => {}); // keep "Hi" if the API is unavailable
  }, []);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => i + 1), 4000);
    return () => clearInterval(id);
  }, []);

  const greeting = greetings[index % greetings.length];

  return (
    <section className={styles.container}>
        <div  className={styles.content}>
            <h1  className={styles.title}><span lang={greeting.lang}>{greeting.text}</span>, I&apos;m Srishti</h1>
            <p  className={styles.description}>
               I am a computer engineer with 4 years of software development experience. Reach out if you would like to know more.
            </p>
            <a  className={styles.contactBtn} href="mailto:srishti.raut1102000@gmail.com"> Contact me</a>
        </div>
        <img  className={styles.heroImg}
        src={getImageUrl("hero/heroImage.png")} 
        alt='Hero-image of me' />
        <div className={styles.topBlur} />
        <div className={styles.bottomBlur}/>
    </section>
    )
  
}
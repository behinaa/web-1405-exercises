import type { NextPage } from "next";
import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import styles from "../styles/Home.module.css";

const Hello: NextPage = () => {
  return (
    <main>
      <Head>
        <title>Hello World Page Title</title>
        <meta property="og:title" content="Hello World" />
      </Head>
      <h1>Hello World!</h1>
      <p><a href="https://nostarch.com">No Starch Press</a></p>
      <p><Link href="/components/weather">Weather</Link></p>
      <p><a href="/api/names">Names</a></p>
      <p><a href="/api/weather/12345">Weather for 12345</a></p>
      <p><a href="/api/graphql">GraphQL</a></p>
      <Image className={styles.logo} src="/vercel.svg" alt="Vercel" width={32} height={28} />
    </main>
  );
};

export default Hello;

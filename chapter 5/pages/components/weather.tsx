import type { NextPage } from "next";
import { useEffect, useState } from "react";
import styles from "../../styles/Home.module.css";

function WeatherComponent({ weather }: WeatherProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount(1);
  }, []);

  return (
    <h1 className={styles.counter} onClick={() => setCount(count + 1)}>
      The weather is {weather}, and the counter shows {count}
    </h1>
  );
}

const WeatherPage: NextPage = () => {
  return <WeatherComponent weather="sunny" />;
};

export default WeatherPage;

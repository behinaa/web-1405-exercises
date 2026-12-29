interface WeatherProps {
  weather: string;
}

type WeatherDetailType = {
  zipcode: string;
  weather: string;
  temp?: number;
};

type ResponseItem = {
  id: number | string;
  name: string;
};

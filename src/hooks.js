import { useState } from "react";
import axios from "axios";
import { v1 as uuid } from "uuid";

function useFlip(initialState = true) {
  const [isFacingUp, setIsFacingUp] = useState(initialState);

  const flipCard = () => {
    setIsFacingUp(isUp => !isUp);
  };

  return [isFacingUp, flipCard];
}

function useAxios(baseUrl) {
  const [data, setData] = useState([]);

  const addData = async (urlEnding = "") => {
    const response = await axios.get(baseUrl + urlEnding);

    setData(data => [
      ...data,
      { ...response.data, id: uuid() }
    ]);
  };

  return [data, addData];
}

export { useFlip, useAxios };
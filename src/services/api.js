import axios from "axios";

const BASE_URL = "http://localhost:8083"; // your Spring Boot backend

export const sendMessage = (data) =>
  axios.post(`${BASE_URL}/webhook`, data);

export const getMessages = (user) =>
  axios.get(`${BASE_URL}/messages/${user}`);
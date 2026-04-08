import axios from "axios";

const API = axios.create({
  baseURL: "https://appoinment-be.onrender.com/api", 
});

export default API;
"use client";

import axios from "axios";
import { TextEncoder, TextDecoder } from "text-encoding-utf-8";

export const API_BASE_URL = "http://localhost:5454/api";

global.TextEncoder = TextEncoder;
global.TextDecoder = TextDecoder;

export const api = axios.create({
  baseURL: API_BASE_URL,
});

api.interceptors.request.use(
  (config) => {
    const jwt = localStorage.getItem("jwt");

    if (jwt) {
      config.headers.Authorization = `Bearer ${jwt}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);
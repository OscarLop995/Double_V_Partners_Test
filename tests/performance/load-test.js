import http from 'k6/http';
import { sleep } from 'k6';
import { htmlReport } from '../summary.js';

export const options = {
  scenarios: {
    constant_load: {
      executor: "constant-vus",
      vus: 150,
      duration: "2m",
      exec: "mainTest",
    },

    ramping_load: {
      executor: "ramping-vus",
      startVUs: 100,
      stages: [
        { duration: "20s", target: 250 },
        { duration: "20s", target: 400 },
        { duration: "20s", target: 550 },
        { duration: "20s", target: 700 },
        { duration: "20s", target: 850 },
        { duration: "20s", target: 1000 },
      ],
      exec: "mainTest",
    },
  },
};

const BASE_URL = "https://fakestoreapi.com";

export function mainTest() {
  http.get(`${BASE_URL}/products`);

  const payload = JSON.stringify({
    title: "Perf Test Product",
    price: 9.99,
    description: "Load test item",
    category: "electronics",
    image: "https://i.imgur.com/test.jpg"
  });

  const headers = { "Content-Type": "application/json" };

  http.post(`${BASE_URL}/products`, payload, { headers });

  sleep(1);
}
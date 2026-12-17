import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '30s', target: 5 },
    { duration: '1m', target: 10 },
    { duration: '30s', target: 0 },
  ],

  thresholds: {
    http_req_duration: ['p(95)<1000'],
    http_req_failed: ['rate<0.01'],
  },
};

export default function () {
  const url = __ENV.BASE_URL || 'http://localhost:3000/';

  const response = http.get(url);

  check(response, {
    'Homepage status is 200': (r) => r.status === 200,
  });

  sleep(1);
}

import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 500, // number of concurrent users
  duration: '5s', // total test time
};

export default function () {
  const payload = JSON.stringify({
    meterId: 'M1',
    kwhConsumedAc: 12.5,
    voltage: 230,
    timestamp: new Date().toISOString(),
  });
  const res = http.post('http://localhost:3000/v1/ingest', payload, {
    headers: { 'Content-Type': 'application/json' },
  });

  check(res, {
    'status is 201': (r) => r.status === 201,
  });

  sleep(0.5); // think time
}

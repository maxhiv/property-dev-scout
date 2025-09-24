import axios from 'axios';
import Bottleneck from 'bottleneck';

export function makeHttp({ rps = 5, concurrency = 2 } = {}) {
  const limiter = new Bottleneck({ minTime: Math.ceil(1000/Math.max(1, rps)), maxConcurrent: concurrency });
  return {
    async get<T>(url: string, headers: Record<string,string> = {}) {
      return limiter.schedule(async () => {
        const res = await axios.get<T>(url, { headers, timeout: 15000 });
        return res.data;
      });
    }
  };
}

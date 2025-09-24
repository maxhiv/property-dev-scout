import axios from 'axios';
import Bottleneck from 'bottleneck';

const limiter = new Bottleneck({
  minTime: 200, // 5 rps default
  maxConcurrent: 2
});

export async function httpGet<T>(url: string, headers: Record<string,string> = {}) {
  return limiter.schedule(async () => {
    const res = await axios.get<T>(url, { headers, timeout: 15000 });
    return res.data;
  });
}

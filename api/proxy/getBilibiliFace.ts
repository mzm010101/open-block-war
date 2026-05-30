import axios from "axios";

/**
 * Fetch Bilibili user face (avatar) URL with fallback strategies.
 * Tries 3 different API endpoints in parallel, returns the first success.
 */
export async function getFaceByBilibili(id: string): Promise<string> {
  const results = await Promise.any([
    getFaceByBilibiliV1(id),
    getFaceByBilibiliV2(id),
    getTenApi(id),
  ]);
  return results;
}

async function getFaceByBilibiliV1(id: string): Promise<string> {
  const { data } = await axios.get(
    `https://api.bilibili.com/x/space/acc/info?mid=${id}`
  );
  const face: string = data?.data?.face ?? "";
  if (face) return face;
  throw new Error("no face from v1");
}

async function getFaceByBilibiliV2(id: string): Promise<string> {
  const { data } = await axios.get(
    `https://api.bilibili.com/x/space/app/index?mid=${id}`
  );
  const face: string = data?.data?.info?.face ?? "";
  if (face) return face;
  throw new Error("no face from v2");
}

async function getTenApi(id: string): Promise<string> {
  const { data } = await axios.get(`https://tenapi.cn/bilibili/?uid=${id}`);
  const face: string = data?.data?.avatar ?? "";
  if (face) return face;
  throw new Error("no face from tenapi");
}

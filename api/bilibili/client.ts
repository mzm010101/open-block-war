import CryptoJS from "crypto-js";
import axios from "axios";

// Bilibili Open Live API credentials
const ACCESS_KEY_ID = "2XFV1LBNMayxHI0VuBBiXmYA";
const ACCESS_KEY_SECRET = "kV8hnkR3MO4MzDkgtHFtCrbU8xdELj";

/**
 * Build Bilibili Open Live API HMAC-SHA256 headers.
 * Spec: https://open-live.bilibili.com/document/
 */
function buildAuthHeaders(body: Record<string, unknown>) {
  const timestamp = Math.floor(Date.now() / 1000);
  const nonce = CryptoJS.HmacSHA256(
    Math.random().toString(),
    "random"
  ).toString();
  const md5 = CryptoJS.MD5(JSON.stringify(body)).toString();

  const headerLines = [
    `x-bili-accesskeyid:${ACCESS_KEY_ID}`,
    `x-bili-content-md5:${md5}`,
    "x-bili-signature-method:HMAC-SHA256",
    `x-bili-signature-nonce:${nonce}`,
    "x-bili-signature-version:1.0",
    `x-bili-timestamp:${timestamp}`,
  ];

  const headerStr = headerLines.join("\n");
  const signature = CryptoJS.HmacSHA256(headerStr, ACCESS_KEY_SECRET).toString();

  const headers: Record<string, string> = {};
  for (const line of headerLines) {
    const [key, value] = line.split(":");
    headers[key] = value;
  }
  headers.Authorization = signature;

  return {
    Accept: "application/json",
    "Content-Type": "application/json",
    ...headers,
  };
}

/**
 * Pre-configured axios instance for Bilibili Open Live API.
 * Automatically signs every request with HMAC-SHA256.
 */
const biliClient = axios.create({
  baseURL: "https://live-open.biliapi.com",
  headers: { Accept: "application/json", "Content-Type": "application/json" },
});

biliClient.interceptors.request.use((config) => {
  const body = config.data ?? {};
  config.headers = {
    ...config.headers,
    ...buildAuthHeaders(body),
  } as Record<string, string>;
  return config;
});

biliClient.interceptors.response.use((res) => res.data);

export default biliClient;

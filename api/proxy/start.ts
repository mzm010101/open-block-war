import biliClient from "../bilibili/client";

const APP_ID = 1675588312996;

/**
 * Start a Bilibili interactive game session using a web_code.
 * Returns the websocket auth_body needed for the DanmakuWebSocket connection.
 */
export default async function start(code: string) {
  const res = await biliClient.post("/v2/app/start", {
    code,
    app_id: APP_ID,
  });
  return (res as any)?.data;
}

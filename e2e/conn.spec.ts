import { expect, test } from "@playwright/test";

test("GET /", async ({ request }) => {
  const response = await request.get("/");
  expect(response.status()).toBe(200);
  expect((await response.json()).message).toEqual(
    "Hello World! Express 서버가 정상적으로 실행 중입니다.",
  );
});

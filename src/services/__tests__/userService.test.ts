import { describe, it, expect, beforeEach } from "vitest";
import { add, isValidName } from "../userService.ts";

// 복잡한 테스트 대신
describe("UserService", () => {
  beforeEach(() => {
    // 복잡한 설정들...
  });

  it("should handle all edge cases with mocks and spies...", () => {
    // 100줄 넘는 테스트 코드
  });
});

// 간단한 테스트부터 시작
it("add function works", () => {
  expect(add(2, 3)).toBe(5);
});

it("user name validation", () => {
  expect(isValidName({ name: "김철수", email: "kim@example.com" })).toBe(true);
  expect(isValidName({ name: "", email: "kim@example.com" })).toBe(false);
});

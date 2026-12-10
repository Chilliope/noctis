import { describe, expect, it } from "vitest";
import { loginSchema, completionSchema, noteSchema } from "@/lib/validators";

describe("loginSchema", () => {
  it("accepts a valid username and password", () => {
    expect(loginSchema.safeParse({ username: "Chilliope", password: "correct horse battery staple" }).success).toBe(true);
  });

  it("rejects missing credentials", () => {
    expect(loginSchema.safeParse({ username: "", password: "" }).success).toBe(false);
  });

  it("trims username whitespace", () => {
    expect(loginSchema.parse({ username: "  Chilliope  ", password: "secret" }).username).toBe("Chilliope");
  });
});

describe("completionSchema", () => {
  it("requires a meaningful reflection", () => {
    expect(completionSchema.safeParse({ reflection: "I understand this now." }).success).toBe(true);
    expect(completionSchema.safeParse({ reflection: "short" }).success).toBe(false);
  });
});

describe("noteSchema", () => {
  it("applies an empty tag list by default", () => {
    expect(noteSchema.parse({ title: "A note", content: "Some useful content." }).tags).toEqual([]);
  });

  it("rejects a blank title", () => {
    expect(noteSchema.safeParse({ title: " ", content: "Content" }).success).toBe(false);
  });
});

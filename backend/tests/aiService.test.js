const { aiServiceUrl } = require("../src/config/aiService");

describe("aiServiceUrl", () => {
  const original = process.env.AI_SERVICE_URL;
  afterEach(() => {
    if (original === undefined) delete process.env.AI_SERVICE_URL;
    else process.env.AI_SERVICE_URL = original;
  });

  it("defaults to the local AI service", () => {
    delete process.env.AI_SERVICE_URL;
    expect(aiServiceUrl()).toBe("http://localhost:8000");
  });

  it("drops trailing slashes and spaces pasted from a dashboard", () => {
    process.env.AI_SERVICE_URL = " https://example.trycloudflare.com// ";
    expect(aiServiceUrl()).toBe("https://example.trycloudflare.com");
  });
});

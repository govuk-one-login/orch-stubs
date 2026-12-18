import { Verifier } from "@pact-foundation/pact";

describe("Provider tests", () => {
  const opts = {
    provider: "UserService",
    providerBaseUrl: "http://localhost:8080",
    pactUrls: [],
    stateHandlers: {
      "dummyAuthCode is a valid authorization code": () => Promise.resolve(),
      'the JWT is signed with {"kty":"EC","d":"A2cfN3vYKgOQ_r1S6PhGHCLLiVEqUshFYExrxMwkq_A","crv":"P-256","kid":"14342354354353","x":"BMyQQqr3NEFYgb9sEo4hRBje_HHEsy87PbNIBGL4Uiw","y":"qoXdkYVomy6HWT6yNLqjHSmYoICs6ioUF565Btx0apw","alg":"ES256"}':
        () => Promise.resolve(),
      "the audience is http://ipv/": () => Promise.resolve(),
    },
  };

  const p = new Verifier(opts);

  describe("product api publishes an event", () => {
    it("can generate messages for specified consumers", async () => {
      // 4. Run the pact verification
      await p.verifyProvider();
    });
  });
});

const JsdomEnvironment = require("jest-environment-jsdom").default;

class CustomJsdomEnvironment extends JsdomEnvironment {
  async setup() {
    await super.setup();
    const { TextEncoder, TextDecoder } = require("util");
    const {
      ReadableStream,
      WritableStream,
      TransformStream,
    } = require("node:stream/web");
    Object.assign(this.global, {
      fetch: globalThis.fetch,
      Headers: globalThis.Headers,
      FormData: globalThis.FormData,
      Request: globalThis.Request,
      Response: globalThis.Response,
      TextEncoder,
      TextDecoder,
      ReadableStream,
      WritableStream,
      TransformStream,
      BroadcastChannel: globalThis.BroadcastChannel,
      structuredClone: globalThis.structuredClone,
    });
  }
}

module.exports = CustomJsdomEnvironment;

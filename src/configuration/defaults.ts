import type { Configuration } from "./configuration";

class Defaults {
  get get() {
    return {
      site: {
        title: "Qupid",
        description: "Deploy landing pages for your product in seconds.",
        faviconUrl: "/favicon.ico",
      },
    } as Configuration;
  }
}

export default Defaults;

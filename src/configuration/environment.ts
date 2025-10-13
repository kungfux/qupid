interface QupidVariables {
  QUPID_SITE_URL?: string;
  QUPID_BASE_URL?: string;
}

export function getQupidVariables(): QupidVariables {
  return {
    QUPID_SITE_URL: process.env.QUPID_SITE_URL,
    QUPID_BASE_URL: process.env.QUPID_BASE_URL,
  };
}

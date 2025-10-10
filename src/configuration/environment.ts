interface QupidVariables {
  QUPID_BASE_URL?: string;
}

export function getQupidVariables(): QupidVariables {
  return {
    QUPID_BASE_URL: process.env.QUPID_BASE_URL,
  };
}

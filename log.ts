const LOG_LEVEL = process.env.LOG_LEVEL || 'warning';

export function info(message?: unknown, ...optionalParams: unknown[]) {
  if (['info', 'debug'].includes(LOG_LEVEL)) {
    console.log(message, ...optionalParams);
  }
}

export function warn(message?: unknown, ...optionalParams: unknown[]) {
  if (['warning', 'error'].includes(LOG_LEVEL)) {
    console.warn(message, ...optionalParams);
  }
}

export function error(message?: unknown, ...optionalParams: unknown[]) {
  if (['error'].includes(LOG_LEVEL)) {
    console.error(message, ...optionalParams);
  }
}

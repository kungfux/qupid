const LOG_LEVEL = process.env.LOG_LEVEL || 'warning';

export function info(message?: any, ...optionalParams: any[]) {
  if (['info', 'debug'].includes(LOG_LEVEL)) {
    console.log(message, ...optionalParams);
  }
}

export function warn(message?: any, ...optionalParams: any[]) {
  if (['warning', 'error'].includes(LOG_LEVEL)) {
    console.warn(message, ...optionalParams);
  }
}

export function error(message?: any, ...optionalParams: any[]) {
  if (['error'].includes(LOG_LEVEL)) {
    console.error(message, ...optionalParams);
  }
}

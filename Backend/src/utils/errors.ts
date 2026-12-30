interface ErrorDetails {
  path: string;
  message: string;
}

export const createError = (
  message: string,
  status: number,
  code: string,
  errorDetails?: ErrorDetails[],
) => {
  const error: any = new Error(message);

  error.status = status;
  error.code = code;
  error.details = errorDetails;

  return error;
};

import axios from "axios";
 
type ApiError = {
  errorMessage?: string;
  errors?: Array<string> | null;
  errorsValidation?: Array<Record<string, string>> | null;
};
 
// Turns an error from Axios into a text for the user: validation errors of the backend are listed one by one.
export const getErrorMessage = (error: unknown): string => {
  if (axios.isAxiosError<ApiError>(error)) {
    const body = error.response?.data;
    if (body?.errorsValidation?.length) {
      return body.errorsValidation
        .flatMap((item) => Object.values(item))
        .join("; ");
    }
    if (body?.errorMessage) {
      return body.errorMessage;
    }
    return error.message;
  }
  return error instanceof Error ? error.message : "Невідома помилка";
};

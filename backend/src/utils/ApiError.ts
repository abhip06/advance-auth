import { ZodIssue } from "zod/v3";

class ApiError extends Error {
  public success: boolean;
  public statusCode: number;
  public errors?: ZodIssue[] | Error[] | undefined;

  constructor(
    statusCode = 500,
    message = "Something went wrong.",
    errors?: ZodIssue[] | Error[]
  ) {
    super(message);
    this.statusCode = statusCode;
    this.success = false;
    this.errors = errors;

    Error.captureStackTrace(this, this.constructor);
  }
}

export { ApiError };

// class ApiError extends Error {
//     public success: boolean;
    
//     constructor(public statusCode: number | 500, public message: string | "Something went wrong.", public errors?: Error[] | []) {
//         super(message);
//         this.statusCode = statusCode;
//         this.message = message;
//         this.success = false;
//         this.errors = errors;

//         Error.captureStackTrace(this, this.constructor);
//     }

// }

// export { ApiError }
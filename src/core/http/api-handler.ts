import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { AppError } from "../errors/AppError";

type Handler = (
  request: Request,
  context?: unknown
) => Promise<Response>;

export function apiHandler(handler: Handler) {
  return async (request: Request, context?: unknown) => {
    try {
      return await handler(request, context);
    } catch (error) {
      if (error instanceof AppError) {
        return NextResponse.json(
          { error: error.message },
          { status: error.statusCode }
        );
      }

      if (error instanceof ZodError) {
        return NextResponse.json(
          {
            error: "Erro de validação",
            issues: error.issues.map((issue) => {
              if (issue.code === "unrecognized_keys") {
                return {
                  ...issue,
                  message: issue.keys
                    .map((key) => `Campo "${key}" não é aceito`)
                    .join(", "),
                };
              }

              return issue;
            }),
          },
          { status: 400 }
        );
      }

      console.error(error);

      return NextResponse.json(
        { error: "Erro interno do servidor" },
        { status: 500 }
      );
    }
  };
}

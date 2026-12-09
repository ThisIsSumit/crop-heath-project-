import { Prisma } from "@prisma/client";
import { NextResponse } from "next/server";
import { ZodError } from "zod";
import type { ApiErrorBody, ApiErrorCode } from "@/lib/types";

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    public readonly code: ApiErrorCode,
    message: string,
    public readonly details?: unknown,
  ) {
    super(message);
  }
}

export const notFound = (what = "Resource") => new ApiError(404, "NOT_FOUND", `${what} not found.`);

function errorResponse(status: number, code: ApiErrorCode, message: string, details?: unknown) {
  const body: ApiErrorBody = { error: { code, message, ...(details ? { details } : {}) } };
  return NextResponse.json(body, { status });
}

/** Maps any thrown value to a consistent JSON error response. */
export function toErrorResponse(error: unknown) {
  if (error instanceof ApiError) return errorResponse(error.status, error.code, error.message, error.details);

  if (error instanceof ZodError) {
    return errorResponse(400, "VALIDATION_ERROR", "The request is invalid.", error.issues.map((i) => ({ path: i.path.join("."), message: i.message })));
  }

  if (error instanceof Prisma.PrismaClientInitializationError) {
    console.error("[api] database unavailable:", error.message);
    return errorResponse(503, "DB_UNAVAILABLE", "The database is not reachable right now.");
  }

  console.error("[api] unexpected error:", error);
  return errorResponse(500, "INTERNAL_ERROR", "Something went wrong on our side.");
}

type Handler<C> = (request: Request, context: C) => Promise<Response>;

/** Wraps a route handler so every failure returns a typed JSON error. */
export function withErrorHandling<C>(handler: Handler<C>): Handler<C> {
  return async (request, context) => {
    try {
      return await handler(request, context);
    } catch (error) {
      return toErrorResponse(error);
    }
  };
}

/** Reads URL search params into a plain object for Zod parsing (empty values dropped). */
export function searchParamsObject(request: Request) {
  const params = new URL(request.url).searchParams;
  const out: Record<string, string> = {};
  params.forEach((value, key) => {
    if (value !== "") out[key] = value;
  });
  return out;
}

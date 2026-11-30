import * as Sentry from '@sentry/nextjs';

interface LogContext {
  source?: string;
  userId?: string;
  extra?: Record<string, unknown>;
  tags?: Record<string, string>;
}

export function logError(error: unknown, context: LogContext = {}): void {
  const err = error instanceof Error ? error : new Error(String(error));

  Sentry.captureException(err, {
    tags: { source: context.source ?? 'app', ...context.tags },
    user: context.userId ? { id: context.userId } : undefined,
    extra: context.extra,
  });
}

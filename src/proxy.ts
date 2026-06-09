import { NextRequest } from 'next/server';

import { hasLocale } from 'next-intl';
import createMiddleware from 'next-intl/middleware';

import { routing } from './i18n/routing';

export default function proxy(request: NextRequest) {
  const headerLocale = request.headers.get('x-your-custom-locale');
  const defaultLocale = hasLocale(routing.locales, headerLocale)
    ? headerLocale
    : routing.defaultLocale;

  const handleI18nRouting = createMiddleware({
    ...routing,
    defaultLocale,
  });
  const response = handleI18nRouting(request);

  response.headers.set('x-your-custom-locale', defaultLocale);

  return response;
}

export const config = {
  matcher: '/((?!_next/static|_next/image|favicon.ico|api|redirect).*)',
};

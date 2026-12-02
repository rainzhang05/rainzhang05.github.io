import { useEffect, useLayoutEffect } from 'react';

/**
 * A layout effect in the browser, an ordinary effect on the server.
 *
 * For work that has to land before the frame it belongs to is painted: a
 * measurement the first frame is drawn from, or an attribute on <html> that
 * the first paint depends on. A layout effect cannot run in server-rendered
 * markup, so which of the two this is gets decided once, when the module
 * loads, and stays that way for the life of the page.
 */
export const useBeforePaint = typeof window === 'undefined' ? useEffect : useLayoutEffect;

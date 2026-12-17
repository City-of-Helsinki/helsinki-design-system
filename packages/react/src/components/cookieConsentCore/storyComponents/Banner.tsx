import { useEffect } from 'react';

import { CookieConsentCore } from '../cookieConsentCore';
import { CreateProps } from '../types';

export const Banner = (props: CreateProps) => {
  useEffect(() => {
    CookieConsentCore.create(props.siteSettings, props.options || {}).catch((error) => {
      // eslint-disable-next-line no-console
      console.error('CookieConsentCore.create failed:', error);
    });
  }, []);

  return null;
};

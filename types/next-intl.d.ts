import common from '../messages/en/common.json';
import pages from '../messages/en/pages.json';

type Messages = typeof pages & typeof common;

declare module 'next-intl' {
  interface AppConfig {
    Messages: Messages;
  }
}

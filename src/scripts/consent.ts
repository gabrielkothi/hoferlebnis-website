/**
 * Cookie banner (vanilla-cookieconsent) and Google Analytics 4.
 *
 * - "Akzeptieren" and "Ablehnen" are equally prominent.
 * - gtag.js is only loaded after consent to the "analytics" category.
 * - Withdrawing consent deletes the GA cookies and reloads the page.
 * - Not shown inside the admin's preview frame.
 */
import 'vanilla-cookieconsent/dist/cookieconsent.css';

import * as CookieConsent from 'vanilla-cookieconsent';

type Gtag = (...args: unknown[]) => void;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
  }
}

function loadGoogleAnalytics(measurementId: string) {
  if (window.gtag) return;
  window.dataLayer = window.dataLayer ?? [];
  // gtag must push the `arguments` object, not an array (Google's snippet does the same).
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  window.gtag('js', new Date());
  window.gtag('config', measurementId);

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  document.head.append(script);
}

export function initConsent(measurementId: string) {
  if (window.self !== window.top) return; // admin preview

  void CookieConsent.run({
    cookie: { name: 'cookie_einstellungen', expiresAfterDays: 182 },
    guiOptions: {
      consentModal: { layout: 'box', position: 'bottom left', equalWeightButtons: true },
      preferencesModal: { layout: 'box', equalWeightButtons: true },
    },
    categories: {
      necessary: { enabled: true, readOnly: true },
      analytics: {
        autoClear: { cookies: [{ name: /^_ga/ }], reloadPage: true },
      },
    },
    onConsent: () => {
      if (CookieConsent.acceptedCategory('analytics')) loadGoogleAnalytics(measurementId);
    },
    onChange: () => {
      if (CookieConsent.acceptedCategory('analytics')) loadGoogleAnalytics(measurementId);
    },
    language: {
      default: 'de',
      translations: {
        de: {
          consentModal: {
            title: 'Darf’s ein Cookie sein?',
            description:
              'Mit deiner Zustimmung messen wir mit Google Analytics, welche Seiten besucht werden. So sehen wir, was euch interessiert. Ohne Zustimmung funktioniert die Website genauso.',
            acceptAllBtn: 'Akzeptieren',
            acceptNecessaryBtn: 'Ablehnen',
            showPreferencesBtn: 'Einstellungen',
            footer: '<a href="/datenschutz">Datenschutz</a> · <a href="/impressum">Impressum</a>',
          },
          preferencesModal: {
            title: 'Cookie-Einstellungen',
            acceptAllBtn: 'Alle akzeptieren',
            acceptNecessaryBtn: 'Alle ablehnen',
            savePreferencesBtn: 'Auswahl speichern',
            closeIconLabel: 'Schließen',
            sections: [
              {
                description:
                  'Du kannst deine Auswahl jederzeit über „Cookie-Einstellungen“ unten auf jeder Seite ändern.',
              },
              {
                title: 'Notwendig',
                description:
                  'Speichert nur deine Auswahl in diesem Fenster. Immer aktiv, keine Weitergabe an Dritte.',
                linkedCategory: 'necessary',
              },
              {
                title: 'Statistik (Google Analytics)',
                description:
                  'Hilft uns zu verstehen, welche Seiten besucht werden. Dabei werden Daten an Google übertragen, auch in die USA. Mehr dazu in der <a href="/datenschutz">Datenschutzerklärung</a>.',
                linkedCategory: 'analytics',
              },
            ],
          },
        },
      },
    },
  });
}

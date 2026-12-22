import type { AnalyticsEvent } from '@tv-shows/shared/analytics';
import type { TFunction } from 'i18next';

import type { EventDescription } from '../../types';
import { getPageName } from './getPageName';

const describe = (title: string, details: string | null = null): EventDescription => ({ title, details });

// An event in human words. The switch is exhaustive: a new event in the contract without a description is a type error
export const describeEvent = (event: AnalyticsEvent, t: TFunction): EventDescription => {
  switch (event.name) {
    case 'session_started': {
      const { isReturning, language, screenWidth, referrer } = event.params;
      const details = t('analytics.details.session', { language: language.toUpperCase(), width: screenWidth });

      return describe(
        t(isReturning ? 'analytics.events.sessionReturning' : 'analytics.events.sessionFirst'),
        referrer ? `${details} · ${t('analytics.details.referrer', { referrer })}` : details,
      );
    }
    case 'page_viewed':
      return describe(t('analytics.events.pageViewed', { page: getPageName(event.params.path, t) }));
    case 'search_performed': {
      const { query, resultsCount } = event.params;

      return resultsCount > 0
        ? describe(t('analytics.events.searchFound', { query, count: resultsCount }))
        : describe(t('analytics.events.searchEmpty', { query }));
    }
    case 'search_failed': {
      const { query, status } = event.params;

      return describe(
        t('analytics.events.searchFailed', { query }),
        status ? t('analytics.details.httpStatus', { status }) : t('analytics.details.noResponse'),
      );
    }
    case 'search_retried':
      return describe(t('analytics.events.searchRetried', { query: event.params.query }));
    case 'search_cleared':
      return describe(t('analytics.events.searchCleared', { query: event.params.previousQuery }));
    case 'genre_toggled': {
      const { genre, isSelected, query } = event.params;

      return describe(
        t(isSelected ? 'analytics.events.genreSelected' : 'analytics.events.genreUnselected', { genre }),
        t('analytics.details.query', { query }),
      );
    }
    case 'genres_reset': {
      const { previousGenres, query } = event.params;

      return describe(
        t('analytics.events.genresReset', { genres: previousGenres.join(', ') }),
        t('analytics.details.query', { query }),
      );
    }
    case 'page_changed': {
      const { from, to, query } = event.params;

      return describe(t('analytics.events.pageChanged', { from, to }), t('analytics.details.query', { query }));
    }
    case 'show_link_opened':
    case 'favorite_added':
    case 'favorite_removed':
    case 'favorite_failed':
    case 'favorite_guest_clicked': {
      const { showName, source } = event.params;
      const keys = {
        show_link_opened: 'analytics.events.showLinkOpened',
        favorite_added: 'analytics.events.favoriteAdded',
        favorite_removed: 'analytics.events.favoriteRemoved',
        favorite_failed: 'analytics.events.favoriteFailed',
        favorite_guest_clicked: 'analytics.events.favoriteGuestClicked',
      } as const;

      return describe(t(keys[event.name], { show: showName }), t(`analytics.sources.${source}`));
    }
    case 'favorites_opened':
      return describe(t('analytics.events.favoritesOpened', { count: event.params.count }));
    case 'ticket_buy_clicked': {
      const { showName, source } = event.params;

      return describe(t('analytics.events.ticketBuyClicked', { show: showName }), t(`analytics.sources.${source}`));
    }
    case 'ticket_purchased': {
      const { showName, cinemaName } = event.params;

      return describe(t('analytics.events.ticketPurchased', { show: showName }), cinemaName);
    }
    case 'ticket_purchase_failed': {
      const { showName, status } = event.params;

      return describe(
        t('analytics.events.ticketPurchaseFailed', { show: showName }),
        status ? t('analytics.details.httpStatus', { status }) : t('analytics.details.noResponse'),
      );
    }
    case 'login_succeeded':
      return describe(t('analytics.events.loginSucceeded'));
    case 'login_failed':
      return describe(t('analytics.events.loginFailed'), t(`analytics.loginReasons.${event.params.reason}`));
    case 'logged_out':
      return describe(t('analytics.events.loggedOut'));
    case 'language_changed': {
      const { from, to } = event.params;

      return describe(t('analytics.events.languageChanged', { from: from.toUpperCase(), to: to.toUpperCase() }));
    }
    case 'feature_flag_exposed': {
      const { name, value } = event.params;

      return describe(t('analytics.events.featureFlagExposed', { name, value: String(value) }));
    }
    case 'connection_changed':
      return describe(t(event.params.isOnline ? 'analytics.events.online' : 'analytics.events.offline'));
  }
};

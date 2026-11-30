import { configs } from '../configs.ts';
import type { SearchParams } from '../types/searchParams.ts';

const fetchExternalMusical = async ({
  show,
  countryCode,
  city,
  stateCode,
}: SearchParams) => {
  // Ticketmaster subgenre id for Arts & Theatre > Theatre > Musical
  const MUSICAL_SUBGENRE_ID = 'KZazBEonSMnZfZ7vAve';

  const url = new URL(
    `${configs.TICKETMASTER_BASE_URL}/discovery/v2/events.json`,
  );
  url.searchParams.set('keyword', show);
  url.searchParams.set('classificationName', 'Arts & Theatre');
  url.searchParams.set('countryCode', countryCode);
  url.searchParams.set('subGenreId', MUSICAL_SUBGENRE_ID);
  if (city) {
    url.searchParams.set('city', city);
  }
  if (stateCode) {
    url.searchParams.set('stateCode', stateCode);
  }
  url.searchParams.set('sort', 'date,asc');
  url.searchParams.set('apikey', `${configs.TICKETMASTER_API_KEY}`);

  const response = await fetch(url);
  if (response.status !== 200) {
    throw new Error(`Request failed with status code ${response.status}`);
  }

  const result = await response.json();
  return result;
};

export { fetchExternalMusical };

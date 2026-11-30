import { Hono } from 'hono';
import { searchShows } from '../services/searchShows.ts';

const app = new Hono();

app.get('/search', async (c) => {
  const showData = c.req.query('show')?.trim();
  const countryCode = c.req.query('countryCode')?.toUpperCase().trim() || 'US';
  const stateCode = c.req.query('stateCode');
  const city = c.req.query('city');

  if (!showData) {
    return c.json({ message: 'Missing search value' }, 400);
  }
  if (countryCode?.length !== 2) {
    return c.json({ message: 'Invalid country code' }, 400);
  }
  try {
    const newSearch = {
      show: showData,
      countryCode: countryCode || 'US',
      stateCode: stateCode,
      city: city,
    };

    const res = await searchShows(newSearch);
    return c.json({ message: 'Success', searchResults: res }, 200);
  } catch (error) {
    console.log('Error with ticketmaster API', error);
    return c.json({ message: 'Encounter an external error' }, 502);
  }
});

export { app };

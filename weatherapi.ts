import { test, expect } from '@playwright/test';

test('Verify Islamabad temperature using OpenWeather API', async ({ request }) => {

  const apiKey = 'YOUR_API_KEY'; // yahan apni key daalna

  const response = await request.get(
    https://api.openweathermap.org/data/2.5/weather?q=Islamabad&appid=${apiKey}
  );

  expect(response.status()).toBe(200);

  const body = await response.json();

  console.log('Temperature:', body.main.temp);

  expect(body.main.temp).toBeDefined();
});
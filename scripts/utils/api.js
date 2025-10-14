// scripts/utils/api.js

const API_BASE_URL = '/api.php';

async function callGeminiAPI(prompt) {
  const response = await fetch(API_BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      prompt: prompt
    }),
  });
  const data = await response.json();
  return data;
}
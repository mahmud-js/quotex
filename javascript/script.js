document.addEventListener('DOMContentLoaded', fetchQuote);

async function fetchQuote() {
    const container = document.getElementById('container');
    const quoteText = document.getElementById('quote-text');
    const quoteAuthor = document.getElementById('quote-author');
    const apiUrl = 'https://dummyjson.com/quotes/random';

    try {
        const response = await fetch(apiUrl, {
            method: 'GET',
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        if (data && data.quote) {
            quoteText.textContent = data.quote;
            quoteAuthor.textContent = `- ${data.author}`;
        } else {
            quoteText.textContent = 'No quote received.';
            quoteAuthor.textContent = '';
        }
    } catch (error) {
        quoteText.textContent = 'Something went wrong :(';
        quoteAuthor.textContent = '- Quote of the Day';
    } finally {
        container.classList.add('show');
    }
}

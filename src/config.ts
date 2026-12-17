// Everything you might need to change lives here.
// Lines marked TODO are waiting on real details.

export const SITE = {
  url: 'https://ojadili.com',
  title: 'Ojadili',
  description:
    'Ojadili, Book One: The Back That Never Touched the Ground. An Igbo folktale retold as a graphic novel for Igbo kids growing up away from home.',
  author: 'Dubem Gbuzue',
  // TODO: confirm this mailbox exists (GoDaddy email or forwarding).
  email: 'hello@ojadili.com',
};

export const BOOK = {
  title: 'Ojadili, Book One',
  subtitle: 'The Back That Never Touched the Ground',
  isbn: '978-1-0643865-0-7',
  trim: '6 × 9 in paperback, full colour',
  ages: '8 to 12',
  price: '30.74',
  currency: 'AUD',
  // The paperback's Amazon ID (its ISBN-10). Same in every Amazon store.
  asin: '1064386504',
  // Fallback link when a visitor's browser can't run the store picker.
  // Share ojadili.com/amazon instead: it sends each reader to their own country's store.
  // Leave kindle as '' to hide the button.
  paperback: 'https://www.amazon.com.au/dp/1064386504',
  kindle: '',
};

export const ANALYTICS = {
  // Cloudflare Web Analytics token (free, no cookies). Paste it here to switch the counter on.
  cloudflareToken: '51b66b38ceb54a1cb9e8e5aec0ffe770',
};

export const SIGNUP = {
  // The form address from your email service (Kit, MailerLite, Buttondown...).
  // Paste it here to switch the email signup on. While it's '', the site shows
  // the plain activity-pages download button and no signup form.
  action: 'https://app.kit.com/forms/10346984/subscriptions',
  // The name that service gives its email box: 'email' for most, 'email_address' for Kit.
  emailField: 'email_address',
  // The promise shown under the box. Keep it true.
  note: 'I’ll only write when there’s Ojadili news, like Book Two. Unsubscribe any time.',
};

// Ojadili's social pages, shown in the footer of every page.
export const SOCIAL = [
  { name: 'Instagram', url: 'https://www.instagram.com/thelegendofojadili/' },
  { name: 'YouTube', url: 'https://www.youtube.com/@thelegendofojadili' },
  { name: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61597451106720' },
];

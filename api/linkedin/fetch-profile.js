// linkedinProfile.js
const express = require('express');
const fetch = require('node-fetch');
const router = express.Router();

// Middleware to parse JSON bodies should be added in your main app:
// app.use(express.json());

/**
 * POST /api/linkedin/fetch-profile
 * Body: { linkedin_access_token: string }
 * Returns: Mapped LinkedIn profile data
 */
router.post('/fetch-profile', async (req, res) => {
  const { linkedin_access_token } = req.body;

  if (!linkedin_access_token) {
    return res.status(400).json({ error: 'Missing LinkedIn access token' });
  }

  try {
    // --- Step 1: Fetch profile data ---
    const profileRes = await fetch('https://api.linkedin.com/v2/me', {
      headers: {
        Authorization: `Bearer ${linkedin_access_token}`,
        'cache-control': 'no-cache',
        'X-Restli-Protocol-Version': '2.0.0',
      },
    });

    if (!profileRes.ok) {
      const errText = await profileRes.text();
      return res.status(profileRes.status).json({ error: 'LinkedIn profile fetch failed', details: errText });
    }

    const profile = await profileRes.json();

    // --- Step 2: Fetch email ---
    const emailRes = await fetch(
      'https://api.linkedin.com/v2/emailAddress?q=members&projection=(elements*(handle~))',
      {
        headers: {
          Authorization: `Bearer ${linkedin_access_token}`,
          'cache-control': 'no-cache',
          'X-Restli-Protocol-Version': '2.0.0',
        },
      }
    );

    if (!emailRes.ok) {
      const errText = await emailRes.text();
      return res.status(emailRes.status).json({ error: 'LinkedIn email fetch failed', details: errText });
    }

    const emailData = await emailRes.json();
    const email = emailData.elements?.[0]?.['handle~']?.emailAddress || '';

    // --- Step 3: Map LinkedIn data ---
    const data = {
      full_name: `${profile.localizedFirstName || ''} ${profile.localizedLastName || ''}`.trim(),
      bio: profile.headline || '',
      location: profile.location?.name || profile['localizedLocationName'] || '',
      linkedin_url: profile.vanityName
        ? `https://www.linkedin.com/in/${profile.vanityName}`
        : profile.id
        ? `https://www.linkedin.com/in/${profile.id}`
        : '',
      phone: '', // LinkedIn API does not provide phone numbers
      email,
      profile_id: profile.id || '',
      first_name: profile.localizedFirstName || '',
      last_name: profile.localizedLastName || '',
      headline: profile.headline || '',
    };

    return res.json(data);
  } catch (err) {
    console.error('LinkedIn fetch error:', err);
    return res.status(500).json({ error: 'Internal server error fetching LinkedIn profile' });
  }
});

module.exports = router;
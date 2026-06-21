# eBay Developer Setup

Keep these values in `.env.local` or your deployment provider's secret manager:

- `EBAY_CLIENT_ID`: eBay App ID / Client ID
- `EBAY_CLIENT_SECRET`: eBay Cert ID / Client Secret
- `EBAY_RU_NAME`: Redirect URL name from your eBay keyset
- `EBAY_REDIRECT_URI`: OAuth callback URL
- `EBAY_MARKETPLACE_ID`: Usually `EBAY_US`
- `EBAY_LOCATION_POSTAL_CODE`: Postal code used for inventory location setup
- `SESSION_SECRET`: Random secret for encrypting stored eBay tokens

Do not paste the real Client Secret, OAuth authorization code, access token, or refresh token into tracked files.

For local development, use:

```powershell
Copy-Item .env.example .env.local
```

Then edit `.env.local`.

For production, put the same values into Vercel, Render, Railway, or whatever host we choose.

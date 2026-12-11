# Environment setup

## Local development

Run these commands from the backend folder:

```bash
npm install
npm run setup:env
```

The setup command creates `.env` only if it does not already exist, generates a fresh 96-character hexadecimal `JWT_SECRET`, and restricts the file permissions where the operating system supports it. It deliberately does not overwrite an existing `.env`.

Open `Back-digitalMarketPlace/.env` and set:

- `DB_PASSWORD`: the password for your local MySQL user. Confirm that the database `digitalmarketplace` exists first; adjust `DB_HOST`, `DB_NAME`, and `DB_USER` if your MySQL setup differs.
- `ZARINPAL_MERCHANT_ID`: your own Zarinpal merchant ID. Real payment requests will not work with the example placeholder.
- `CORS_ORIGINS`: comma-separated exact frontend origins, without trailing slashes.
- `BACKEND_URL` and `FRONTEND_URL`: the URLs the browser and payment callback can reach.

The example values assume the frontend runs at `http://localhost:1234` and the backend at `http://127.0.0.1:8080`. Change them if your local dev servers use different ports.

## Production

Set environment variables in the hosting provider's secret/environment-variable settings; do not commit a production `.env` file. Use:

- A newly generated, unique `JWT_SECRET` with at least 32 characters.
- Valid MySQL connection values.
- The real `ZARINPAL_MERCHANT_ID`.
- HTTPS `BACKEND_URL` and `FRONTEND_URL`.
- An explicit `CORS_ORIGINS` list containing only trusted frontend origins.

The application now fails at startup if required database values are missing, the JWT secret is too short, or production payment/origin/HTTPS settings are incomplete.

## Credential rotation

The old `.env` file was removed from the current source tree, but deleting a file in a later commit does not erase it from Git history. If that historical file contained real credentials, rotate the MySQL password and any exposed payment/provider credentials in their respective control panels. Generate a new JWT secret as well; this invalidates previously issued JWTs and forces users to sign in again.

Do not paste secrets into chat, issues, pull requests, or committed files.

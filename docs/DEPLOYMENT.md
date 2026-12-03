# Deployment Guide

## Local Dev
```sh
cp example.env .env
npm i
npm run dev # http://localhost:5173
```

## Docker
```sh
docker compose up -d
# app: :8080, supabase: :54321
```

## Supabase Migrations
```sh
npx supabase db reset
npx supabase migration up
```

## Vercel
- Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`
- Enable auto-deploy from `main`

## Checklist
- [ ] `example.env` copied
- [ ] `supabase/config.toml` reviewed
- [ ] `vite.config.ts` proxy configured

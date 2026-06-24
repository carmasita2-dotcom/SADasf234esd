# DigitalWorkShop

نظام كاشير احترافي (سوبر ماركت / بلايستيشن / آلة حاسبة احتياطية).

## التشغيل محلياً

```bash
bun install
bun run dev
```

افتح http://localhost:8080

## النشر على GitHub Pages

1. ارفع المشروع على repo جديد على GitHub.
2. من إعدادات الـ repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. اعمل أي push على branch `main` — الـ workflow في `.github/workflows/deploy.yml` هيبني وينشر تلقائياً.
4. الموقع هيبقى شغّال على `https://<username>.github.io/<repo-name>/`.

الموقع SPA بـ hash routing، يعني الروابط شكلها `…/#/supermarket` — ده اللي بيخليه يشتغل على GitHub Pages بدون 404.

## النشر على أي static host تاني

`bun run build` بيطلع فولدر `dist/`. ارفعه على Netlify / Cloudflare Pages / Vercel أو حتى من جهازك مباشرة.

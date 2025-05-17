# nextjs-crypto-scam-check

**Next.js page** for people approached about investments.

## What is it?

Investment scammers use model photos. Check the face before you trust the pitch. It embeds the face search widget.

## How do I use it?

- `npm install`
- Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_FACESEEK_REF`.
- `npm run dev`

```bash
npm run dev
```

## Where does my referral code go?

Wherever `YOURCODE` appears. The snippet is:

```html
<script src="https://www.faceseek.online/widget.js" data-ref="YOURCODE"></script>
<p style="font:12px/1.4 sans-serif;text-align:center;margin:6px 0">Powered by <a href="https://www.faceseek.online/face-search" target="_blank" rel="noopener">FaceSeek</a> — free reverse face search</p>
```

## How does it work in this stack?

App Router page with a `"use client"` component that injects the script in an effect. The referral code comes from `NEXT_PUBLIC_FACESEEK_REF`.

## Anything that can go wrong?

- The widget component must stay a client component; the page itself can remain a server component.
- If you set a Content-Security-Policy header in `next.config.js`, allow https://www.faceseek.online for scripts.

## Is it okay to run searches on anyone?

No. Genuine advisors can be verified through official registers. Face search can be misused. Use it on your own photos or with permission, and read the service's terms. See [docs/NOTES.md](docs/NOTES.md).

## Is there more?

For a managed version of this, see FaceOnLive's face search: https://faceonlive.com/face-search-online/

## License

MIT

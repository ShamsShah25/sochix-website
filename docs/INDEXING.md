# Getting the site into search engines

The site is ready to be indexed: `robots.txt` allows it, `sitemap.xml` lists the public pages, and preview deployments are blocked. **It is not indexed until you complete the steps below and the search engines crawl it.** That can take days or weeks.

If you plan to buy a domain, connect it first and set `NEXT_PUBLIC_SITE_URL`. Then you only do this once.

## Google Search Console

1. Open https://search.google.com/search-console and sign in.
2. Choose **Add property**, then **URL prefix**, and enter the full site address.
3. Under **HTML tag**, copy only the `content` value.
4. In Vercel, add it as `GOOGLE_SITE_VERIFICATION` for Production and redeploy.
5. Go back and choose **Verify**.
6. Open **Sitemaps**, enter `sitemap.xml` and choose **Submit**.
7. Paste the home page address in the top search bar and choose **Request indexing**.

With your own domain you can use a **Domain** property instead and verify it with a DNS record.

## Bing Webmaster Tools

1. Open https://www.bing.com/webmasters and sign in.
2. The quickest way is **Import from Google Search Console**.
3. Or add the site by hand, copy the `content` value of the `msvalidate.01` tag, add it in Vercel as `BING_SITE_VERIFICATION`, redeploy and verify.
4. Submit `https://your-address/sitemap.xml` under **Sitemaps**.

## IndexNow (Bing, Yandex and others)

`public/acc34c5b94b8824a0edddb16bf7613fa.txt` proves ownership to IndexNow. After changing a page, open this address with the page's URL at the end:

```
https://api.indexnow.org/indexnow?key=acc34c5b94b8824a0edddb16bf7613fa&url=https://sochix.vercel.app/
```

Google doesn't use IndexNow. Use Search Console for Google.

## Check the structured data

- https://validator.schema.org checks all of it.
- https://search.google.com/test/rich-results shows what Google can use. Google limits which sites get FAQ results, so don't expect them to appear. The markup still helps machines read the answers.

## After you connect a custom domain

1. Add the domain in Vercel under Settings, Domains.
2. Set `NEXT_PUBLIC_SITE_URL` to it and redeploy, so the canonical link, sitemap and structured data all change together.
3. Repeat the steps above for the new address.

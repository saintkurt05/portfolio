# Research & manuscripts

## Add or change a paper

1. Make a website copy of the PDF. The last page is usually the end of the references, so appendices with addresses, phone numbers, signatures or consent forms stay private:

   ```sh
   sh add-paper.sh "/path/to/paper.pdf" short-name 68 "Paper title" "Author names"
   ```

   It stops if it finds an email address or mobile number in the text. It can't read scanned pages or photos, so look through the copy in `manuscripts/` yourself.
2. Copy a block in `manuscripts.js` and fill it in. `slug` becomes the address, `/research/short-name/`.
3. Run `node source/build-research.mjs`, then `node source/preview.mjs`, and open http://127.0.0.1:8378/
4. Run `sh update-site.sh` to put it live.

A paper with an empty `contributions` list is a draft. You see it on your computer, but its page and PDF are never uploaded.

To keep a finished paper off the site for now, add `hold: true,` to its block. Delete that line to publish it.

## Use a subdomain, such as research.yourdomain.com

The papers already work at `kurt-encarnacion.pages.dev/research/`. A subdomain needs a domain you own; you can't add one to a `pages.dev` address.

1. Add your domain to your Cloudflare account (Domains, then Onboard a domain) and follow the steps to point it at Cloudflare.
2. Create the second site once: `npx wrangler pages project create kurt-research --production-branch main`
3. Upload the research pages: `sh update-research.sh`
4. In Cloudflare, open Workers & Pages, then `kurt-research`, then Custom domains, then Set up a domain. Enter `research.yourdomain.com`. Cloudflare adds the DNS record for you.

If your DNS stays with another company, still do step 4 first, then add this record there:

| Type | Name | Target |
|---|---|---|
| CNAME | research | kurt-research.pages.dev |

Run `sh update-research.sh` again whenever you change a paper. The subdomain pages name the main site as the original, so search engines don't treat them as copies.

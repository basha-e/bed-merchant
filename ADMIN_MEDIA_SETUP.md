# Owner media desk setup

The owner editor is at `/manage`. Published photos and layout settings are served by the public website; editing and uploads require the signed owner session.

## One-time live setup

1. In the Vercel project, open **Storage** and create a **public Blob** store for website media. Connect it to the Production environment. Vercel adds the Blob store connection variables to the project.
2. In **Settings → Environment Variables**, add:
   - `BABU_ADMIN_PASSWORD`: a long, unique password for the owner.
   - `BABU_ADMIN_SESSION_SECRET`: a different, random secret of at least 32 characters.
3. Redeploy the site so the new environment values are available.
4. Open `https://your-site.example/manage`, sign in, and publish any changes.

Only the owner password and session secret are needed for the editor. Do not add them to source control or expose them in a `NEXT_PUBLIC_` variable.

## Local development

Copy `.env.example` to `.env.local` and set the two owner values. Without a connected Blob store, local development saves the media manifest to `data/site-media.json` and uploaded images to `public/uploads/`. Those local files are ignored by Git and do not update the live website.

## Owner controls

- Choose a hero photo and set its crop focus.
- Upload, hide, reorder, feature, categorize, or remove work photos.
- Edit fabric photos, short descriptions, per-metre prices, and visibility.
- Edit cotton/filling photos, short descriptions, per-kilogram prices, and visibility.
- Select an editorial collage, even grid, or horizontal strip for the work gallery.
- Preview the gallery at desktop and mobile widths, then publish the draft.

The customer quote page is `/quote`. It reads its fabric and filling options from the same published media manifest. Filling photos can be added later; a missing photo uses a simple placeholder. Fabric prices can stay blank to show “Price on request.”

Uploads are resized to WebP before they reach the server. Removing an image from the content only deletes its stored file when no published section still references it.

# osbyrne.me

## Homepage photos

Manage images in the [Cloudflare R2 bucket](https://dash.cloudflare.com/7512ee540130ed1366a5034ae53d3c58/r2/default/buckets/osbyrne-homepage-photos). The homepage picks one image from the [public photo list](https://photos.osbyrne.me/photos.json) on each reload.

- **Add a photo.** Upload it to the bucket root, then add its filename and alt text to `photos.json` and upload the updated list to the same bucket. Use a simple filename like `napoli-01.webp`. The site supports JPEG, PNG, WebP, and AVIF.
- **Remove a photo.** Remove its entry from `photos.json` and upload the updated list before deleting the image from the bucket.

Each entry looks like `{"key": "napoli-01.webp", "alt": "A street in Naples"}`. The list is a JSON array, and it can be empty. Photo updates take effect without redeploying the website.

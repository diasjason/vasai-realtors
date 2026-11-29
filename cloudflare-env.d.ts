declare namespace Cloudflare {
  interface Env {
    DB: D1Database;
    BUCKET: R2Bucket;
    CLIENTSCALE_PUBLIC_SITE_KEY?: string;
  }
}

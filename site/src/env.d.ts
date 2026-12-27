interface ImportMetaEnv {
  /** URL of the self-hosted Umami script. Analytics stay off when unset. */
  readonly PUBLIC_UMAMI_SRC?: string;
  /** Umami website id. Analytics stay off when unset. */
  readonly PUBLIC_UMAMI_WEBSITE_ID?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

/**
 * Minimal type shim for @sparticuz/chromium.
 *
 * The package ships its own types; this declaration only covers the two
 * members used by lib/services/puppeteer-launch.ts so typechecking also
 * works in environments where the (large, serverless-only) Chromium binary
 * package is not installed. Runtime behavior is unchanged.
 */
declare module '@sparticuz/chromium' {
  const chromium: {
    args: string[];
    executablePath: () => Promise<string>;
  };
  export default chromium;
}

// nizep-build-meta-scan: build meta scan
export const VERSION = "0.3.0";

export function run(argv: string[]): number {
  if (argv.length === 0) {
    console.error("usage: nizep-build-meta-scan FILE");
    return 2;
  }
  return 0;
}

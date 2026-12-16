# nizep-build-meta-scan design notes

These design notes explain why nizep-build-meta-scan keeps its build meta scan report sorted, small and free of runtime dependencies.

Covers build meta scan for version strings. Out of scope: everything else.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Pre-release versions sort before the release with the same core version, so this case is handled explicitly.

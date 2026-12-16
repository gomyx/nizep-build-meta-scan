# nizep-build-meta-scan examples

Worked examples for nizep-build-meta-scan: each one shows a small input with a build meta scan problem and the exact report it produces.

## Example 1

```
$ nizep-build-meta-scan sample1.txt
nizep-build-meta-scan: version 1: ok (build meta scan)
```

Exit status: 0.

## Example 2

```
$ nizep-build-meta-scan sample2.txt
nizep-build-meta-scan: version 2: fix (build meta scan)
```

Exit status: 1.

## Example 3

```
$ nizep-build-meta-scan sample3.txt
nizep-build-meta-scan: version 3: warn (build meta scan)
```

Exit status: 1.


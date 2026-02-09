# IF__AUTH_OK — n8n IF node condition

## Expression (boolean comparison)

```
{{ $json.ok === true }}
```

### How to configure in n8n UI

1. Open the **IF__AUTH_OK** node.
2. Set **Conditions** to **Expression**.
3. Use the following expression as a **Boolean** condition:

```
{{ $json.ok === true }}
```

This uses strict equality (`===`) so:
- `true` (boolean) -> routes to **true** branch
- `false` (boolean) -> routes to **false** branch
- `"false"` (string) -> routes to **false** branch (not === true)
- `"true"` (string) -> routes to **false** branch (not === true)
- `undefined` / `null` -> routes to **false** branch

The triple-equals comparison guarantees deterministic routing regardless of
any implicit string coercion n8n might apply.

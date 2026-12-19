---
status: shipped
tags:
  - status/done
  - type/rfc
---

# Signal9 Editorial Handbook

###### Systems Architecture · One-Liner Markdown & Theme Showcase

**Bold**, *italic*, ***both***, ~~strike~~, ==highlight==, `mergeSnapshot()`, [[Sync Protocol]], [Obsidian](https://obsidian.md), <kbd>Ctrl</kbd>+<kbd>P</kbd>, and inline math $O(\log N)$[^1].

#signal9 #status/done #status/wip #priority/high #type/rfc #type/idea

> "Good typography is invisible until it fails—crisp hairlines and tonal restraint let dense writing breathe."

```ts
export interface SyncRecord { readonly id: string; revision: number; }
export const merge = (a: SyncRecord, b: SyncRecord): SyncRecord =>
  b.revision > a.revision ? { ...b } : { ...a }; // deterministic LWW
```

> [!multi-column]
>
> > [!blank]
> > | Surface | Token | Role |
> > | --- | --- | --- |
> > | Canvas | `--s9-bg` | Reading focus |
> > | Card | `--s9-card` | `1px` elevation |
> > | Accent | `#f5c451` | Focal signals |
>
> > [!note] Local-First Sync Budget
> > Keep writes synchronous in `SQLite` WAL; flush deltas asynchronously.
> > - [x] Cold-start hydration `< 45 ms`
> > - [/] Schema `v2.4` snapshot migrator
> > - [!] Audit zero-knowledge encryption
> > - [ ] Multi-device airplane-mode soak test

---

## Heading Level 2 · Typography & Callout Palette

### Heading Level 3 · Section Subhead
#### Heading Level 4 · Component Label
##### Heading Level 5 · Micro Section Label

> [!multi-column]
>
> > [!note] Note
> > Tinted `1px` frame for reference context.
>
> > [!tip] Tip
> > Use `cssclasses: [wide]` for full-width specs.
>
> > [!warning] Warning
> > Pair wall time with a monotonic `HLC` clock.
>
> > [!danger] Danger
> > Never block editor writes on network ACKs.

> [!multi-column]
>
> > [!blank]
> > - [x] Done (`[x]`) · WAL compaction verified
> > - [/] In Progress (`[/]`) · Delta batching
> > - [>] Forwarded (`[>]`) · Blob dedup (`v2.5`)
> > - [<] Scheduled (`[<]`) · Monday fuzz run
> > - [ ] Open (`[ ]`) · Publish latency metrics
>
> > [!blank]
> > - [!] Important (`[!]`) · Zero plaintext on disk
> > - [?] Question (`[?]`) · Content-addressed chunks?
> > - [*] Starred (`[*]`) · Crash-safe invariant
> > - [-] Cancelled (`[-]`) · Legacy HTTP polling
> > <progress value="78" max="100"></progress>

> [!multi-column]
>
> > [!blank]
> > - Storage Layer (`vault.db`)
> >   - Write-Ahead Log (`WAL`)
> >     - Per-frame CRC32 checksum
> > - Transport · Idempotent WebSocket replay
>
> > [!blank]
> > 1. Append local mutation to `vault.db`
> > 2. Increment hybrid logical clock (`HLC`)
> > 3. Batch & flush compressed delta frame

---

## Built-In Editorial Extensions, Diagrams & Math

> [!multi-column]
>
> > [!timeline] Milestones
> > - **v2.0** — Sub-millisecond SQLite WAL core
> > - **v2.2** — Batched frames (`-68%` battery)
> > - **v2.4** — Offline hybrid logical clocks
>
> > [!tabs]
> >
> > > [!tab]+ TypeScript
> > > ```ts
> > > const ack = await relay.push(journal.pending(64));
> > > ```
> >
> > > [!tab]- Config
> > > ```toml
> > > mode = "local-first"
> > > batch_size = 64
> > > ```

> [!board] Kanban Swimlanes
> - **Backlog**
>   - Blob chunking
> - **In Progress**
>   - `v2.4` migrator
> - **Shipped**
>   - SQLite WAL core

```mermaid
flowchart LR
  Editor["Editor"] --> WAL["SQLite WAL"] --> Worker["Sync Worker"] --> Peers["Devices"]
```

$$
T_{\text{converge}} \le d + \Delta \cdot \lceil \log_2 N \rceil
$$

[^1]: Signal9 bundles DM Sans, JetBrains Mono & Source Serif 4 offline (zero external network calls).

---
title: Designing Local-First Sync Engines
date: 2026-04-12
status: active
version: 2.4
published: true
category:
  - architecture
  - field-notes
tags:
  - status/done
  - type/rfc
  - local-first
  - distributed-systems
---

# Designing Local-First Sync Engines

###### Field Notes · Distributed Architecture

Modern workspace tools feel effortless when reads and writes resolve against local storage in under a millisecond. By treating the local database (`vault.db`) as the primary source of truth and reconciling deltas asynchronously over [[Sync Protocol]], applications stay fast offline and resilient across intermittent networks.

For background on state convergence, see [[Conflict Resolution]], the [SQLite Write-Ahead Logging reference](https://www.sqlite.org/wal.html), or draft a note for [[Storage Benchmarks]]. Use ==deterministic merge clocks== alongside **idempotent mutations**, *append-only journals*, and ~~blocking network writes~~ to keep state predictable.

#architecture #sync-engine #offline-first

> "Simplicity is a prerequisite for reliability. Software that works cleanly on a single machine before touching the network degrades gracefully when the network disappears."
>
> — Systems Engineering Notebook · Editorial Pull-Quote

---

## 1. Reconciling State with `mergeSnapshot()`

### Deterministic Clock Ordering

#### Vector Lamport Comparison

Every client writes local mutations to a compact journal before broadcasting batched frames. The helper below compares logical timestamps and resolves concurrent edits without requiring a central lock server:

```ts
export interface SyncRecord {
  readonly id: string;
  revision: number;
  updatedAt: number;
  payload: Record<string, unknown>;
}

/** Merge an incoming remote record into local storage deterministically. */
export function mergeSnapshot(local: SyncRecord, remote: SyncRecord): SyncRecord {
  const isNewer =
    remote.revision > local.revision ||
    (remote.revision === local.revision && remote.updatedAt > local.updatedAt);

  return isNewer ? { ...remote } : { ...local };
}
```

---

## 2. Comparing Synchronization Strategies

| Strategy | Latency | Conflict Handling | Best Fit |
| --- | --- | --- | --- |
| Last-Write-Wins (`LWW`) | `< 2 ms` local | Timestamp tie-breaker | Settings, metadata, bookmarks |
| Operational Transform (`OT`) | `20–80 ms` | Central transform server | Real-time co-editing suites |
| State-Based CRDT | `< 5 ms` local | Commutative lattice merge | Offline-first notes & mobile apps |

> [!note] Design Principle · Local Latency Budget
> Keep interactive writes strictly synchronous against `IndexedDB` or `SQLite`. Network retries belong in a background worker so typing never stalls on high-latency links.

> [!tip] Quick Navigation Shortcuts
> Press <kbd>Ctrl</kbd> + <kbd>P</kbd> for the Command Palette or <kbd>Ctrl</kbd> + <kbd>O</kbd> to jump between notes without leaving the keyboard.

> [!warning] Clock Drift Guardrail
> Never rely on raw wall-clock timestamps alone. Pair physical time with a monotonic hybrid logical counter (`HLC`) to prevent silent overwrites when a device clock skews backward.

---

## 3. Replication Pipeline & Convergence

```mermaid
flowchart LR
  Editor["Local Editor"] --> Journal["WAL Journal"]
  Journal --> Worker["Sync Worker"]
  Worker --> Relay["Edge Relay"]
  Relay --> Peers["Connected Devices"]
```

Convergence bound for bounded message delay $d$ and gossip interval $\Delta$:

$$
T_{\text{converge}} \le d + \Delta \cdot \lceil \log_2 N \rceil
$$

---

## 4. Release Readiness Checklist

- [x] Verify append-only WAL compaction under `10,000` queued mutations
- [x] Benchmark cold-start hydration time below `45 ms`
- [/] Draft migration guide for schema `v2.4` snapshots
- [ ] Run multi-device airplane-mode reconnect soak test
- [!] Audit encryption-at-rest key derivation parameters
- [*] Pin architectural overview in workspace root
- [?] Evaluate delta compression for binary attachments
- [-] Deprecate legacy polling transport[^1]

<progress value="74" max="100"></progress>

[^1]: WebSocket frame batching replaced short-polling in release `v2.2`, reducing idle battery drain by 68%.

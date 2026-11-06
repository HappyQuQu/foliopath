# FolioPath runtime rules

These requirements supplement the [repository instructions](../../AGENTS.md).
Read the relevant sections before changing runtime behavior.

## Filesystem safety

- All media filesystem access must go through `internal/files`.
- Public APIs accept library IDs, media IDs, and relative paths only; never accept an
  arbitrary absolute path.
- Lexically normalize each configured library root and requested target with
  `internal/pathpolicy`, then resolve and open it only through the kernel-anchored
  `internal/files` boundary. Do not use a pathname pre-check as proof of containment.
- Reject traversal, duplicate-encoding traversal, NUL bytes, and symlink escapes.
- On Linux, anchor all real media opens at the `/library` directory file descriptor and
  use `openat2` with `RESOLVE_BENEATH | RESOLVE_NO_SYMLINKS | RESOLVE_NO_XDEV`. If the
  kernel, flags, seccomp, or LSM cannot provide that boundary, fail closed; never
  silently fall back to `os.Root`, realpath, or device/inode checks.
- Reject every nested mount below `/library`, including same-device and self bind
  mounts. If independent host volumes are needed, the operator must first present one
  mount-crossing-free host root and mount it once at `/library`; FolioPath does not
  promise or configure a particular union technology.
- Treat non-Linux filesystem adapters as development-only evidence. They do not prove
  the Linux-equivalent mount boundary or expand the supported release platforms.
- Do not follow directory symlinks during scanning unless an accepted ADR defines safe
  behavior. Never cross filesystem boundaries implicitly.
- Keep `/library` read-only in the default deployment. ADR-0042 is the sole accepted
  finite write exception: explicit deployment authorization plus administrator opt-in,
  deletion-owned use cases and files-owned anchored Linux writes. The trash
  area is an ordinary reserved directory within the same media filesystem, excluded
  from every media discovery/read path; never add a mount or copy/delete fallback.
  Read-boundary evidence alone does not prove write safety. DELETE-S1/S2 local
  gates permit production-component UI development; DELETE-S4 must pass before
  production writable deployment. Store the database, settings, scan
  state, operation/recovery records and generated cache under `/app/data`.

## Scanning and jobs

- Scan directories incrementally; do not load a complete tree into memory and do not
  start an unbounded goroutine per entry.
- Index every readable directory, including empty directories, and maintain direct
  and recursive media counts without hiding directories that contain no media.
- Use bounded global queues and explicit concurrency limits shared by all libraries.
- Identify catalog entries by `library_id` plus normalized relative path.
- Record each full scan with a generation. Upsert discovered entries in bounded
  transactions and remove stale entries only after the entire scan succeeds.
- A cancelled, failed, offline, or partially unreadable scan must preserve previously
  indexed entries. Record the failure for display and retry.
- Correctness must not depend on filesystem watchers. Startup, manual, and scheduled
  reconciliation scans remain authoritative.
- Run a full scan on library creation and startup, and default scheduled full scans
  to every 24 hours with a UI setting to change or disable them.
- Provide cooperative scan cancellation. Preserve the last reliable index and any
  safely committed additions, and require a later full scan to reconcile.
- Scan hidden items, but skip the maintained system-derived/recycle directory list
  and expose skipped counts.
- Make jobs restart-safe and idempotent. Write derived files to a temporary file and
  atomically rename them into place.
- ADR-0027: only signal-marked planned shutdown may hand back automatic-tag,
  image-semantic and face claims after both processor and heartbeat exit. Release
  the exact fenced claim in one audited transaction, undoing only its attempt
  charge and preserving all committed progress and identities. Cancellation wins;
  crashes retain the three-attempt limit. Legacy bootstrap handoff is offline-only
  after verified owner stop/full backup and requires an exact bounded snapshot.
- ADR-0030: automatic tags may recover only explicitly classified temporary tag
  service outages within one 60-second recovery window and at most two extra
  analyses per image. Probe the exact identity before resending, retain the same
  claim/checkpoint, respect cancellation, and never retry identity/output failures
  or revive terminal jobs implicitly. Existing missing scheduling preserves runs.
- ADR-0022 permits an in-flight face job to wait at most 60 seconds per transient
  catalog scan, without holding a transaction; recheck cancellation, availability,
  and the existing lease every second. New admission still requires a ready library.
  Persist only fixed per-asset failure codes with the fenced checkpoint. Keep an
  unresolved failure eligible for missing-only retry even when an older successful
  result exists; never invent historical failure reasons or return raw exceptions.

## SQLite

- Use SQLite in WAL mode for a single FolioPath instance. Do not place `/app/data` on
  SMB or NFS unless support is explicitly designed and documented.
- ADR-0023: never open a live Docker Desktop SQLite database from the macOS/Windows
  host, even for an integrity query. Online checks must share the owning container's
  Linux kernel and lock domain: use `docker exec <app> /app/foliopath database-check`.
  Do not run migrations, checkpoints, or host SQLite against active data. Stop the
  owner before copying a complete backup; host inspection is for detached backups.
- ADR-0038: Docker Desktop deployment data must use a prepared Linux named volume,
  with verified stopped backup/copy before switching. Keep the original host data as
  a detached historical copy; never synchronize it against the live volume. Native
  Linux local bind deployments remain subject to ADR-0023. Preserve every existing
  AI overlay and the single media mount (read-only unless ADR-0042 was explicitly
  enabled); never change its mode implicitly during data maintenance.
- Every directory, asset, thumbnail, and scan row is scoped by `library_id`; enforce
  uniqueness for active normalized relative paths within a library. ADR-0042 plans
  separate trash namespaces so a replacement at the original path cannot inherit
  the recycled asset's identity or curation; the schema change still requires S1/S2.
- Serialize writes, batch scan mutations, keep transactions bounded, and set a busy
  timeout. Do not hold a transaction while doing filesystem or media processing.
- Use keyset/cursor pagination with a stable unique tie-breaker; do not use `OFFSET`
  for media browsing.
- Keep thumbnail bytes out of SQLite.
- Add migrations; never edit a migration that may have shipped.

## Media processing

- ADR-0036 accepts opt-in OCR runtime and authenticated library management. Bind
  a deployment-pinned independent identity; keep libraries off until explicit
  admin requests. Reuse ContentService/files, imagevips, the existing ML client,
  resourcecontrol and jobs.WorkerPool. Recheck originals after processing; only
  definitive preprocessor input failures become bad-source rows. Temporary scan
  waits are bounded to 60 seconds with lease/cancellation checks, without holding
  transactions or repeating inference. Busy deferral and signal-marked, audited
  post-worker handoff preserve progress; crashes keep the three-attempt limit.
  No OCR plaintext/search/UI or automatic missing admission is implied.

- ADR-0035 accepts dormant OCR source-bound storage and fenced per-library
  jobs/epochs with bounded recovery and clear batches. Keep it disabled and
  uncomposed until runtime/API gates. Persist only normalized bounded output or
  fixed source-failure codes, atomically with its checkpoint; never turn model/IO
  faults into bad media. Disable, cancellation, generation change and clear fence
  old writers. Preserve all other capabilities and curation.

- ADR-0034 permits the isolated OCR producer overlay and an explicit request-local
  route adapter around the frozen scheduler. Delegate all admission, deadlines and
  reaping to the original owner; only the private legacy-core admission category
  may map OCR to visual. Public requests/child kind/cache/identity stay OCR. Keep
  all legacy source bytes, identities and actual outputs verified; the OCR runtime
  and immutable overlay digest cover the extension. Never add a second live queue,
  silently edit legacy hashes, or compose persistent OCR jobs/search before gates.

- ADR-0033 additionally accepts OCR's independent `ocr-rgb-png-v1` image
  preprocessor in imagevips, consuming already-opened streams only. Bind the
  canonical OCR input contract explicitly; share existing native-memory admission
  and close image references before releasing it. Do not change legacy semantic,
  face or tag pixels/identities, auto-enable OCR, or treat IO/native failures as
  bad source media. Production OCR composition/persistence remains gated.

- ADR-0032 accepts only the isolated OCR identity/result contract and Go transport
  consumer. OCR owns its own fingerprint and strict bounded plaintext/quadrilateral
  results; remoteml shares the existing HTTP admission/deadline, verifies deployment
  expectations before sending image bytes, and never retries or labels unknown
  service failures as bad media. No production OCR service registration, source-bound
  persistence/jobs, search/UI or activation is authorized by this transport slice.

- POST-MVP-5 model downloads follow ADR-0016: only a deployment-owned fixed
  catalog may supply HTTPS URLs and exact hashes. Browser APIs accept opaque
  download IDs, never URLs; downloads reuse the bounded model-install worker
  and verified atomic managed store. Downloaded is not activated or release-ready.

- ADR-0017 permits an explicit deployment-owned model download HTTP/HTTPS proxy.
  ADR-0018 additionally permits authenticated administrator inherit/direct/custom
  overrides persisted under /app/data with revision conflict protection. Only the
  custom proxy origin is exposed to administrators, never the deployment URL.
  Connectivity tests use one fixed verified source, never a browser-supplied target.
  Never inherit ambient proxy variables. Proxy mode delegates destination DNS/address
  enforcement to the trusted proxy; preserve HTTPS verification, target literal-IP/local-name
  rejection, fixed redirect hosts, hashes and bounded installs. No implicit direct fallback.

- Use libvips through `govips` for image metadata and thumbnails.
- Use `ffprobe` for video metadata and `ffmpeg` for poster extraction.
- The MVP format contract is JPEG, PNG, WebP, and GIF for image indexing/thumbnails,
  plus MP4, MOV, and MKV for video indexing/posters. SVG, HEIC/HEIF, AVIF, and RAW
  are outside the MVP contract.
- The MVP serves supported originals with HTTP Range requests and does not transcode
  video.
- Apply timeouts, cancellation, input-size safeguards, and bounded concurrency to all
  subprocesses. Treat media files and metadata as untrusted input.
- ADR-0024: imagevips owns one process-wide, cancellable large-image native-memory
  admission shared by thumbnails, face and semantic preprocessing. Acquire before
  compressed/native working allocations and release only after ImageRef/thread
  cleanup and idle-memory reclamation. Do not replace it with per-feature/library
  gates, change pixels/model identities, or add reads to caller-owned cancellation
  and no-progress streams merely to classify a resource lane.
- ADR-0025: deployment may select only the reviewed English 512-dimensional or
  XLM-Roberta-Large-Vit-B-16Plus 640-dimensional semantic profile. Verify model,
  dimension and identity together; never relabel old vectors. Keep legacy face/tag
  identities and workers separate from the multilingual overlay while sharing one
  inference scheduler. Its bounded snapshots use dedicated disposable disk scratch,
  never media/database storage; large-model tests do not prove the small-model budget.
- ADR-0028: semantic image preprocessing defaults to the unchanged v3 contract.
  The explicit deployment profile `png-v4` permits bounded 64 MiB / 40 MP PNG
  inputs with pre-load header checks and the same native-memory admission. Bind
  this profile to a distinct semantic identity; never relabel old vectors or
  switch in-flight jobs implicitly. Face and automatic-tag preprocessing remain
  unchanged by that semantic setting. ADR-0029 permits an independent deployment
  `tag.image_preprocessing` profile (empty v3 or png-v4), bound to both the tag
  fingerprint and its preprocessor; never inherit the semantic selection. Tag
  identity changes reprocess enabled libraries without clearing manual tags or
  removal suppression, and require verified stopped backup before deployment.
- ADR-0026: curation owns the reviewed automatic-category catalog and exact
  Chinese/English aliases. Localized display must never rename stored tags or infer
  manual provenance. The photo-tag overlay binds its allowed keys and execution
  sources to an independent tag identity, retains legacy semantic/face identities,
  and reuses the one inference scheduler, transform owner and bounded child.
  Display-language preferences never trigger reprocessing; category changes do.
- Derive cache keys from asset identity plus source fingerprint and transform version
  so stale thumbnails cannot be reused.
- Default the thumbnail cache quota to 10 GiB, make it UI-configurable, evict
  reconstructible entries by LRU at the configured waterline, and preserve a safe
  free-space margin for SQLite and temporary writes.

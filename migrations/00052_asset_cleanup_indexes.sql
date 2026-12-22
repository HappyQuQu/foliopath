-- +goose Up
-- Cascading a stale asset must not scan all jobs and thumbnails in its library.
CREATE INDEX media_jobs_library_asset ON media_jobs(library_id, asset_id);
CREATE INDEX thumbnails_library_asset ON thumbnails(library_id, asset_id);

-- +goose Down
DROP INDEX thumbnails_library_asset;
DROP INDEX media_jobs_library_asset;

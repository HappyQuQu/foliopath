-- +goose Up
CREATE INDEX directories_browse_modified ON directories(library_id, parent_id, mtime_ns, id);

-- +goose Down
DROP INDEX directories_browse_modified;

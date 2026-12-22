import {
  type InfiniteData,
  type QueryClient,
  infiniteQueryOptions,
  useInfiniteQuery,
  useQuery,
} from "@tanstack/react-query";

import {
  getDirectory,
  listAssets,
  listDirectories,
  type AssetPage,
  type AssetKind,
  type AssetSort,
  type DirectoryPage,
  type SortOrder,
} from "../../lib/api/catalog";
import { folderOrders, type FolderOrder } from "./urlState";
import { mediaDerivedStatePending } from "../../lib/media/availability";

export const pendingThumbnailRefreshMs = 2_500;
export const pendingThumbnailRefreshPageBudget = 4;

export function pendingThumbnailRefreshInterval(
  pages: AssetPage[] | undefined,
): number | false {
  return pages &&
    pages.length <= pendingThumbnailRefreshPageBudget &&
    pages.some((page) => page.items.some(mediaDerivedStatePending))
    ? pendingThumbnailRefreshMs
    : false;
}

export const catalogKeys = {
  all: ["catalog"] as const,
  directories: (libraryId: string, parentId: string | undefined, q: string, folders: FolderOrder = "name") =>
    ["catalog", "directories", libraryId, parentId ?? "root", q, folders] as const,
  directory: (directoryId: string) =>
    ["catalog", "directory", directoryId] as const,
  assets: (
    libraryId: string,
    directoryId: string | undefined,
    recursive: boolean,
    q: string,
    kinds: AssetKind[] | undefined,
    sort: AssetSort,
    order: SortOrder,
  ) =>
    [
      "catalog",
      "assets",
      libraryId,
      directoryId ?? "root",
      recursive,
      q,
      kinds?.join(",") ?? "all",
      sort,
      order,
    ] as const,
};

export interface CatalogScope {
  folders?: FolderOrder | undefined;
  directoryId?: string | undefined;
  kinds?: AssetKind[] | undefined;
  libraryId: string;
  order: SortOrder;
  q: string;
  recursive: boolean;
  sort: AssetSort;
}

export async function refreshCatalogScope(
  queryClient: QueryClient,
  scope: CatalogScope,
): Promise<void> {
  const directoriesKey = catalogKeys.directories(
    scope.libraryId,
    scope.directoryId,
    scope.q,
    scope.folders,
  );
  const assetsKey = catalogKeys.assets(
    scope.libraryId,
    scope.directoryId,
    scope.recursive,
    scope.q,
    scope.kinds,
    scope.sort,
    scope.order,
  );

  if (scope.q) keepOnlyFirstPage<DirectoryPage>(queryClient, directoriesKey);
  keepOnlyFirstPage<AssetPage>(queryClient, assetsKey);

  const keys = [
    directoriesKey,
    assetsKey,
    ...(scope.directoryId ? [catalogKeys.directory(scope.directoryId)] : []),
  ];
  await Promise.all(
    keys.map((queryKey) =>
      queryClient.refetchQueries({ exact: true, queryKey, type: "active" }),
    ),
  );
}

export function directoryQueryOptions({
  enabled = true,
  libraryId,
  parentId,
  folders = "name",
  q = "",
}: {
  enabled?: boolean;
  libraryId: string;
  parentId?: string | undefined;
  folders?: FolderOrder | undefined;
  q?: string | undefined;
}) {
  return infiniteQueryOptions({
    queryKey: catalogKeys.directories(libraryId, parentId, q, folders),
    meta: { preservePagesOnRefresh: !q },
    queryFn: ({ pageParam, signal }) =>
      listDirectories({
        ...folderOrders[folders],
        libraryId,
        signal,
        ...(parentId ? { parentId } : {}),
        ...(q ? { q } : {}),
        ...(pageParam ? { cursor: pageParam } : {}),
      }),
    enabled: enabled && libraryId.length > 0,
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (lastPage) => lastPage.nextCursor ?? undefined,
    staleTime: 15_000,
  });
}

export function useDirectoriesQuery(params: Parameters<typeof directoryQueryOptions>[0]) {
  return useInfiniteQuery(directoryQueryOptions(params));
}

export function useAssetsQuery({
  directoryId,
  enabled = true,
  kinds,
  libraryId,
  order,
  q = "",
  recursive,
  sort,
}: {
  directoryId?: string | undefined;
  enabled?: boolean;
  kinds?: AssetKind[] | undefined;
  libraryId: string;
  order: SortOrder;
  q?: string | undefined;
  recursive: boolean;
  sort: AssetSort;
}) {
  return useInfiniteQuery({
    queryKey: catalogKeys.assets(
      libraryId,
      directoryId,
      recursive,
      q,
      kinds,
      sort,
      order,
    ),
    queryFn: ({ pageParam }) =>
      listAssets({
        libraryId,
        ...(kinds ? { kinds } : {}),
        order,
        ...(q ? { q } : {}),
        recursive,
        sort,
        ...(directoryId ? { directoryId } : {}),
        ...(pageParam ? { cursor: pageParam } : {}),
      }),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (lastPage) => lastPage.nextCursor ?? undefined,
    enabled,
    refetchInterval: (query) =>
      pendingThumbnailRefreshInterval(query.state.data?.pages),
    staleTime: 15_000,
  });
}

export function useDirectoryQuery(directoryId: string | undefined) {
  return useQuery({
    queryKey: catalogKeys.directory(directoryId ?? "root"),
    queryFn: () => {
      if (!directoryId) throw new Error("A directory ID is required.");
      return getDirectory(directoryId);
    },
    enabled: Boolean(directoryId),
    staleTime: 15_000,
  });
}

function keepOnlyFirstPage<Page>(
  queryClient: QueryClient,
  queryKey: readonly unknown[],
): void {
  queryClient.setQueryData<InfiniteData<Page, unknown>>(queryKey, (current) =>
    current && current.pages.length > 1
      ? {
          pageParams: current.pageParams.slice(0, 1),
          pages: current.pages.slice(0, 1),
        }
      : current,
  );
}

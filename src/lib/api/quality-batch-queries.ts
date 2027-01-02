import {
  keepPreviousData,
  useMutation,
  useQueries,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import {
  declareBatch,
  getBatch,
  listBatches,
  type Batch,
  type BatchQuery,
  type DeclareBatchInput,
} from "./quality-batches";
import { useHasTokens } from "./queries";
import type { UUID } from "./types";

export const qualityBatchKeys = {
  list: (query: BatchQuery) => ["quality", "batches", query] as const,
  detail: (id: UUID) => ["quality", "batch", id] as const,
};

export function useBatches(query: BatchQuery, enabled = true) {
  const hasTokens = useHasTokens();
  return useQuery({
    queryKey: qualityBatchKeys.list(query),
    queryFn: ({ signal }) => listBatches(query, signal),
    enabled: enabled && hasTokens,
    placeholderData: keepPreviousData,
    retry: false,
  });
}

export function useBatch(id: UUID) {
  const hasTokens = useHasTokens();
  return useQuery({
    queryKey: qualityBatchKeys.detail(id),
    queryFn: ({ signal }) => getBatch(id, signal),
    enabled: hasTokens,
    retry: false,
  });
}

/** Full records for the given batches, for a panel that needs their HOLDs. */
export function useBatchDetails(ids: UUID[]) {
  const hasTokens = useHasTokens();
  return useQueries({
    queries: ids.map((id) => ({
      queryKey: qualityBatchKeys.detail(id),
      queryFn: ({ signal }: { signal: AbortSignal }) => getBatch(id, signal),
      enabled: hasTokens,
      staleTime: 30_000,
      retry: false,
    })),
  });
}

/** A step can also change certificates, NCRs and notices, so all Q&C data is refreshed. */
function useRefreshQuality() {
  const queryClient = useQueryClient();
  return () => void queryClient.invalidateQueries({ queryKey: ["quality"] });
}

export function useDeclareBatch() {
  return useMutation({
    mutationFn: (input: DeclareBatchInput) => declareBatch(input),
    onSuccess: useRefreshQuality(),
  });
}

/**
 * Runs one step on a batch. The refresh also follows a refusal, because the
 * server can put the batch on HOLD while it refuses a step.
 */
export function useBatchStep() {
  const queryClient = useQueryClient();
  const refresh = useRefreshQuality();
  return useMutation({
    mutationFn: (step: () => Promise<Batch>) => step(),
    onSuccess: (batch) => queryClient.setQueryData(qualityBatchKeys.detail(batch.id), batch),
    onSettled: refresh,
  });
}

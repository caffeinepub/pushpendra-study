import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Chapter, Medium } from "../backend";
import { useActor } from "./useActor";

export function useSeedData() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("No actor");
      await actor.seedData();
    },
    onSuccess: () => {
      queryClient.invalidateQueries();
    },
  });
}

export function useChaptersByClass(classNum: number | null) {
  const { actor, isFetching } = useActor();
  return useQuery<Chapter[]>({
    queryKey: ["chapters", "class", classNum],
    queryFn: async () => {
      if (!actor || classNum === null) return [];
      return actor.getChaptersByClass(BigInt(classNum));
    },
    enabled: !!actor && !isFetching && classNum !== null,
  });
}

export function useChaptersBySubject(subject: string | null) {
  const { actor, isFetching } = useActor();
  return useQuery<Chapter[]>({
    queryKey: ["chapters", "subject", subject],
    queryFn: async () => {
      if (!actor || !subject) return [];
      return actor.getChaptersBySubject(subject);
    },
    enabled: !!actor && !isFetching && !!subject,
  });
}

export function useChaptersByMedium(medium: Medium | null) {
  const { actor, isFetching } = useActor();
  return useQuery<Chapter[]>({
    queryKey: ["chapters", "medium", medium],
    queryFn: async () => {
      if (!actor || !medium) return [];
      return actor.getChaptersByMedium(medium);
    },
    enabled: !!actor && !isFetching && !!medium,
  });
}

export function useUserRole() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["userRole"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getCallerUserRole();
    },
    enabled: !!actor && !isFetching,
  });
}

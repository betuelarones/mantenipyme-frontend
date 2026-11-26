import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { usersApi } from './api';

export function useUsers(enabled = true) {
  return useQuery({ queryKey: ['users'], queryFn: usersApi.list, enabled });
}

export function useSaveUser() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: (input: { id?: string; payload: Parameters<typeof usersApi.create>[0] }) =>
      input.id
        ? usersApi.update(input.id, input.payload)
        : usersApi.create(input.payload),
    onSuccess: () => client.invalidateQueries({ queryKey: ['users'] }),
  });
}

export function useSetUserActive() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: (input: { id: string; active: boolean }) =>
      usersApi.update(input.id, { active: input.active }),
    onSuccess: () => client.invalidateQueries({ queryKey: ['users'] }),
  });
}

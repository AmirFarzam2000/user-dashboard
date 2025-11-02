import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useLocalUsers } from '@/store/useLocalUsers';
import { getUserById } from '@/app/api/user';

export function useUserDetails(userId: number) {
  const { localUsers, isUserDeleted } = useLocalUsers();
  
  // Find local user first
  const localUser = useMemo(() => {
    return localUsers.find((u) => u.id === userId);
  }, [localUsers, userId]);

  // Only fetch from API if not a local user and not deleted
  const { data: apiUser, isLoading, error } = useQuery({
    queryKey: ['user', userId],
    queryFn: () => getUserById(userId),
    enabled: !localUser && userId > 0 && !isUserDeleted(userId),
  });

  // Return the user from local or API
  const user = useMemo(() => {
    if (localUser) return localUser;
    if (apiUser && !isUserDeleted(userId)) return apiUser;
    return null;
  }, [localUser, apiUser, userId, isUserDeleted]);

  // Loading state should be false if we have a local user
  const isLoadingState = useMemo(() => {
    if (localUser) return false;
    return isLoading;
  }, [localUser, isLoading]);

  return {
    user,
    isLoading: isLoadingState,
    error,
  };
}


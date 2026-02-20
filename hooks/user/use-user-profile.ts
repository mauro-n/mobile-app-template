import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { userRepository } from '@/data/user/user.repository';
import type { UpdateUserDto } from '@/data/user/user.dto';

const USER_PROFILE_KEY = ['user', 'profile'];

export function useUserProfile() {
  return useQuery({
    queryKey: USER_PROFILE_KEY,
    queryFn: () => userRepository.getProfile(),
  });
}

export function useUpdateUserProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (updates: UpdateUserDto) => userRepository.updateProfile(updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: USER_PROFILE_KEY });
    },
  });
}

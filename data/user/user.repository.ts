import { httpClient } from '@/data/http-client';
import type { UpdateUserDto, UserDto } from './user.dto';
import type { User } from './user.model';

function mapUserDtoToModel(dto: UserDto): User {
  return {
    id: dto.id,
    email: dto.email,
    displayName: dto.display_name,
    avatarUrl: dto.avatar_url,
    createdAt: dto.created_at,
    updatedAt: dto.updated_at,
  };
}

export const userRepository = {
  async getProfile(): Promise<User> {
    const { data } = await httpClient.get<UserDto>('/user/profile');
    return mapUserDtoToModel(data);
  },

  async updateProfile(updates: UpdateUserDto): Promise<User> {
    const { data } = await httpClient.patch<UserDto>('/user/profile', updates);
    return mapUserDtoToModel(data);
  },
};

export interface UserDto {
  id: string;
  email: string;
  display_name: string;
  avatar_url?: string;
  created_at: string;
  updated_at: string;
}

export interface UpdateUserDto {
  display_name?: string;
  avatar_url?: string;
}

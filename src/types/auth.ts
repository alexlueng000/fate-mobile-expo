export type ProfileBrief = {
  id: number;
  gender: string;
  birth_date: string;
  birth_time: string;
  birth_location: string;
  display_info: string;
};

export type User = {
  id: number;
  email?: string | null;
  username?: string | null;
  nickname?: string | null;
  avatar_url?: string | null;
  is_admin: boolean;
  default_birth_data?: string | null;
  has_profile: boolean;
  profile_brief?: ProfileBrief | null;
};

export type LoginRequest = {
  email: string;
  password: string;
};

export type LoginResponse = {
  access_token: string;
  token_type: 'bearer';
  user: User;
};


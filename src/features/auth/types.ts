export interface SignupRequest {
  name: string;
  email: string;
  password: string;
  rePassword: string;
  phone: string;
}

export interface SignupUser {
  name: string;
  email: string;
  role: string;
  phone?: string;
}

export interface UpdateLoggedUserRequest {
  name: string;
  email: string;
  phone: string;
}

export type UpdateLoggedUserPayload = Partial<UpdateLoggedUserRequest>;

export interface UpdateLoggedUserResponse {
  message: string;
  user: SignupUser;
}

export interface AuthResponse {
  message: string;
  user: SignupUser;
  token: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export type AuthActionResult =
  | { success: true; message: string; user: SignupUser }
  | {
      success: false;
      message: string;
      fieldErrors?: Partial<Record<keyof SignupRequest | keyof LoginRequest | "terms", string>>;
    };

export type SignupResponse = AuthResponse;
export type SignupActionResult = AuthActionResult;

/** Other auth endpoints remain opaque until their response examples are confirmed. */
export type AuthApiRequest = unknown;
export type AuthApiResponse = unknown;

import { ApiErrorResponse, ApiResponse } from "@/lib/types";
import { LoginFormData } from "../schemas/loginFormSchema";

export type { ApiErrorResponse, ApiResponse };

export interface User {
  id: string;
  email: string;
  name: string;
  roleName?: string;
  facultyId?: string;
  studyProgramId?: string;
  faculty?: {
    id?: string;
  };
  studyProgram?: {
    id?: string;
    facultyId?: string;
    faculty?: {
      id?: string;
    };
  };
}

export interface AuthResponseData {
  access_token: string;
  refresh_token: string;
  user: User;
}

export type AuthResponse = ApiResponse<AuthResponseData>;

export interface AuthContextType {
  user: User | undefined;
  isLoading: boolean;
  isLoggingIn: boolean;
  isLoggingOut: boolean;
  login: (values: LoginFormData) => Promise<AuthResponse>;
  logout: () => Promise<void>;
}

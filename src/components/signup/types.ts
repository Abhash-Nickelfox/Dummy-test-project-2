interface SignupProps {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
}

interface SignupErrors {
  username?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
}

interface SignupResponse {
  success: boolean;
  errors: SignupErrors;
}

export { SignupProps, SignupErrors, SignupResponse };

interface ButtonSize {
  small: 'small';
  medium: 'medium';
  large: 'large';
}

interface ButtonVariant {
  primary: 'primary';
  secondary: 'secondary';
  danger: 'danger';
}

interface ButtonProps {
  children: React.ReactNode;
  size?: ButtonSize[keyof ButtonSize];
  variant?: ButtonVariant[keyof ButtonVariant];
  onClick?: () => void;
  disabled?: boolean;
} 

export { ButtonProps, ButtonSize, ButtonVariant };

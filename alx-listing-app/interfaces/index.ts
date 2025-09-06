// Placeholder interfaces for the project
export interface CardProps {
  // Define Card component props here
  title?: string;
  description?: string;
  image?: string;
}

export interface ButtonProps {
  // Define Button component props here
  text?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
}
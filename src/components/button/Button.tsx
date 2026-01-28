import React from "react";
import "./Button.scss";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label?: string;
  icon?: string | React.ReactNode;
  iconSize?: number;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
  className?: string;
  variant?: "default" | "icon-only" | "text";
}

const Button: React.FC<ButtonProps> = ({
  label,
  icon,
  iconSize = 20,
  onClick,
  disabled = false,
  className = "",
  variant,
  children,
  ...props
}) => {
  const isIconOnly = variant === "icon-only" || (!label && !children && icon);
  const buttonClass = `button ${isIconOnly ? "button--icon-only" : ""} ${variant === "text" ? "button--text" : ""} ${className}`.trim();

  const renderIcon = () => {
    if (!icon) return null;
    
    if (typeof icon === "string") {
      return (
        <span
          className="button__icon"
          style={{ width: iconSize, height: iconSize }}
          dangerouslySetInnerHTML={{ __html: icon }}
        />
      );
    }
    
    return <span className="button__icon" style={{ width: iconSize, height: iconSize }}>{icon}</span>;
  };

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={buttonClass}
      {...props}
    >
      {renderIcon()}
      {label && <span className="button__label">{label}</span>}
      {children && !label && <span className="button__label">{children}</span>}
    </button>
  );
};

export default Button;

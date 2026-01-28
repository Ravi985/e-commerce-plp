import React from "react";
import "./ErrorMessage.scss";
import Button from "../button/Button";
import { ErrorIcon } from "../icons";
interface ErrorMessageProps {
  error: Error | string;
  onRetry?: () => void;
  retryLabel?: string;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({
  error,
  onRetry,
  retryLabel = "Try Again",
}) => {
  const errorMessage = error instanceof Error ? error.message : error;

  return (
    <div className="error-message" role="alert">
      <div className="error-message__container">
        <ErrorIcon width={48} height={48} className="error-message__icon" />
        <p className="error-message__text">{errorMessage}</p>
        {onRetry && <Button onClick={onRetry} label={retryLabel} />}
      </div>
    </div>
  );
};

export default ErrorMessage;

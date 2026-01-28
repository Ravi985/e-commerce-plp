import React from "react";
import "./Loading.scss";

interface LoadingProps {
  message?: string;
  fullScreen?: boolean;
}

const Loading: React.FC<LoadingProps> = ({ 
  message = "Loading...", 
  fullScreen = false 
}) => {
  return (
    <div className={`loading ${fullScreen ? "loading--fullscreen" : ""}`} role="status" aria-live="polite">
      <div className="loading__spinner" aria-hidden="true">
        <div className="loading__spinner-circle"></div>
      </div>
      <p className="loading__message">{message}</p>
    </div>
  );
};

export default Loading;

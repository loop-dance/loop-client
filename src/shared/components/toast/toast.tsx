interface ToastProps {
  message: string;
  onUndoClick?: () => void;
}

const Toast = ({ message, onUndoClick }: ToastProps) => {
  return (
    <div
      role="status"
      className="fixed inset-x-4 bottom-[calc(var(--bottom-bar-height,0px)+1rem)] z-50 mx-auto flex w-fit items-center gap-4 rounded-full bg-selected px-5 py-3 text-b2-medium text-inverse"
    >
      {message}
      {onUndoClick && (
        <button
          type="button"
          onClick={onUndoClick}
          className="-my-3 shrink-0 py-3 text-b2-bold text-mint-fill"
        >
          되돌리기
        </button>
      )}
    </div>
  );
};

export default Toast;

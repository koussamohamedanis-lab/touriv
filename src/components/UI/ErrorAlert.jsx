/**
 * Error Alert Component
 */

export const ErrorAlert = ({ message, onDismiss }) => {
  return (
    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4">
      <span className="block sm:inline">
        {message}
      </span>
      {onDismiss && (
        <button
          onClick={onDismiss}
          className="absolute top-0 bottom-0 right-0 px-4 py-3 text-red-700 hover:text-red-900"
        >
          ✕
        </button>
      )}
    </div>
  );
};

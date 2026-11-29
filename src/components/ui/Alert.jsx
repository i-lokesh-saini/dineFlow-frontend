// src/components/Alert.jsx
const styles = {
    success: 'bg-tertiary text-background',
    error: 'bg-error text-background',
    warning: 'bg-primary text-background',
};

export default function Alert({ type = 'success', message, onClose }) {
    if (!message) return null;

    return (
        <div role="alert" className={`flex items-center justify-between gap-4 rounded-sm px-4 py-3 ${styles[type]}`}>
            <p className="body-sm">{message}</p>
            <button type="button" onClick={onClose} aria-label="Close" className="cursor-pointer font-bold">
                ✕
            </button>
        </div>
    );
}
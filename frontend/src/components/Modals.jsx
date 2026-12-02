import{useEffect}from 'react';

function Modal({title, onClose, children}){
    useEffect(()=>{
        const handleKeyDown=(event)=>{
            if(event.key === 'Escape'){
                onClose();
            }
        };
        document.addEventListener('keydown', handleKeyDown);
        return()=>{
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [onClose]);
    return(
        <div className="modal-overlay" onClick={onClose}>
            <div className='model'
            role='dialog'
            aria-modal="true"
            aria-label={title}
            onClick={(event)=>event.stopPropagation()}
            >
                {children}
            </div>
        </div>
    );
}
export function ConfirmModal({
    title, 
    message, 
    ConfirmText='Delete',
    loading=false,
    onConfirm,
    onCancel,
}){
    return(
        <Modal title={title} onClose={loading ? () => {}:onCancel}>
            <h2>{title}</h2>
            <p>{message}</p>
            <div className="modal-actions">
                <button type='button'
                className='btn btn-outline'
                onClick={onCancel}
                disabled={loading}
                >
                    Cancel 
                </button>
                <button type='button'
                className='btn btn-danger'
                onClick={onConfirm}
                disabled={loading}
                >
                    {loading ? 'Deleting...':ConfirmText}
                </button>
            </div>
        </Modal>
    );
}
export function SuccessPopup({message,onClose}){
    return(
        <Modal title="Success" onClose={onClose}>
            <div className="success-icon" aria-hidden="true">
                ✓
            </div>
            <h2>Success</h2>
            <p>{message}</p>
            <div className="modal-actions">
                <button type="button" className="btn btn-primary" onClick={onClose} >
                    OK
                </button>
            </div>
        </Modal>
    );
}

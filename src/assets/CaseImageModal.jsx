import { useEffect, useRef, useState } from 'react';

const CaseImageModal = ({ src, alt, onClose, onStep }) => {
    const [isZoomed, setIsZoomed]               = useState(false);
    const [transformOrigin, setTransformOrigin] = useState('50% 50%');
    const [translate, setTranslate]             = useState({ x: 0, y: 0 });
    const [isDragging, setIsDragging]           = useState(false);

    const dialogRef = useRef(null);
    const startPosRef   = useRef({ x: 0, y: 0 });
    const hasDraggedRef = useRef(false);

    useEffect(() => {
        const dialog = dialogRef.current;
        dialog.showModal();
        return () => dialog.close();
    }, []);

    const handleMouseDown = (e) => {
        e.stopPropagation();
        if (e.button !== 0) return;
        if (isZoomed) {
            setIsDragging(true);
            hasDraggedRef.current = false;
            startPosRef.current = { x: e.clientX - translate.x, y: e.clientY - translate.y };
        }
    };

    useEffect(() => {
        const onMove = (e) => {
            if (!isDragging) return;
            const dx = Math.abs(e.clientX - (startPosRef.current.x + translate.x));
            const dy = Math.abs(e.clientY - (startPosRef.current.y + translate.y));
            if (dx > 5 || dy > 5) hasDraggedRef.current = true;
            if (hasDraggedRef.current)
                setTranslate({ x: e.clientX - startPosRef.current.x, y: e.clientY - startPosRef.current.y });
        };
        const onUp = () => { if (isDragging) setIsDragging(false); };
        if (isDragging) { window.addEventListener('mousemove', onMove); window.addEventListener('mouseup', onUp); }
        return () => { window.removeEventListener('mousemove', onMove); window.removeEventListener('mouseup', onUp); };
    }, [isDragging, translate]);

    const handleImgClick = (e) => {
        e.stopPropagation();
        if (hasDraggedRef.current) { hasDraggedRef.current = false; return; }
        if (isZoomed) { setIsZoomed(false); setTranslate({ x: 0, y: 0 }); }
        else {
            const rect = e.currentTarget.getBoundingClientRect();
            setTransformOrigin(`${((e.clientX - rect.left) / rect.width) * 100}% ${((e.clientY - rect.top) / rect.height) * 100}%`);
            setTranslate({ x: 0, y: 0 });
            setIsZoomed(true);
        }
    };

    const cursor = isDragging ? 'grabbing' : isZoomed ? 'zoom-out' : 'zoom-in';

    return (
        <dialog
            ref={dialogRef}
            aria-label={alt}
            className="case-img-modal-overlay"
            onClick={(event) => { if (event.target === event.currentTarget && !isZoomed) onClose(); }}
            onCancel={(event) => {
                event.preventDefault();
                event.stopPropagation();
                if (isZoomed) { setIsZoomed(false); setTranslate({ x: 0, y: 0 }); }
                else onClose();
            }}
            onKeyDown={(event) => {
                if (!onStep || isZoomed) return;
                if (event.key === 'ArrowLeft') onStep(-1);
                if (event.key === 'ArrowRight') onStep(1);
            }}
        >
            <button className="case-img-modal-close" onClick={onClose} type="button" aria-label="Закрыть изображение">×</button>
            <div className="case-img-modal-wrapper" onClick={(e) => e.stopPropagation()}>
                <img
                    src={src} alt={alt}
                    onClick={handleImgClick}
                    onMouseDown={handleMouseDown}
                    onDragStart={(e) => e.preventDefault()}
                    style={{
                        cursor,
                        transform: isZoomed
                            ? `translate(${translate.x}px,${translate.y}px) scale(3)`
                            : 'translate(0,0) scale(1)',
                        transformOrigin,
                        transition: isDragging ? 'none' : 'transform 0.35s cubic-bezier(0.25,1,0.5,1)',
                        maxWidth: '90vw', maxHeight: '85vh', objectFit: 'contain',
                        display: 'block', userSelect: 'none',
                    }}
                />
                {isZoomed && (
                    <div className="case-img-modal-hint">Перетащите мышью · Клик или Escape — уменьшить</div>
                )}
            </div>
            {onStep && !isZoomed && (
                <div className="case-img-modal-nav">
                    <button type="button" onClick={() => onStep(-1)} aria-label="Предыдущее изображение">←</button>
                    <button type="button" onClick={() => onStep(1)} aria-label="Следующее изображение">→</button>
                </div>
            )}
        </dialog>
    );
};

export default CaseImageModal;

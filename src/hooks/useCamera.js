import { useState, useRef, useCallback } from 'react';

export const useCamera = () => {
    const webcamRef = useRef(null);
    const [isFrontCamera, setIsFrontCamera] = useState(true);

    const toggleCamera = () => {
        setIsFrontCamera(prev => !prev);
    };

    /**
     * Captures screenshot from webcam, draws it to a canvas,
     * overlays a watermark (username & timestamp), and returns Data URL.
     */
    const captureWithWatermark = useCallback((username = 'User') => {
        if (!webcamRef.current) return null;

        const imageSrc = webcamRef.current.getScreenshot();
        if (!imageSrc) return null;

        return new Promise((resolve) => {
            const img = new Image();
            img.onload = () => {
                // Create offscreen canvas
                const canvas = document.createElement('canvas');
                canvas.width = img.width;
                canvas.height = img.height;
                const ctx = canvas.getContext('2d');

                // Draw base camera image
                if (isFrontCamera) {
                    // Mirror image if front facing
                    ctx.translate(canvas.width, 0);
                    ctx.scale(-1, 1);
                }
                ctx.drawImage(img, 0, 0);

                // Reset transform for text drawing
                if (isFrontCamera) {
                    ctx.setTransform(1, 0, 0, 1, 0, 0);
                }

                // Setup Watermark Style
                ctx.fillStyle = 'rgba(255, 255, 255, 0.85)'; // Semi-transparent white
                ctx.font = 'bold 20px Inter, Arial, sans-serif';
                ctx.textAlign = 'right';
                ctx.textBaseline = 'bottom';

                // Add slight shadow for readability
                ctx.shadowColor = 'rgba(0,0,0,0.8)';
                ctx.shadowBlur = 4;
                ctx.shadowOffsetX = 1;
                ctx.shadowOffsetY = 1;

                // Prepare watermark text
                const timestamp = new Date().toLocaleString();
                const textLine1 = `Captured by: ${username}`;
                const textLine2 = timestamp;

                // Draw Watermark in bottom right corner
                const padding = 20;
                ctx.fillText(textLine1, canvas.width - padding, canvas.height - padding - 24);
                ctx.fillText(textLine2, canvas.width - padding, canvas.height - padding);

                // Return watermarked image as data URL
                resolve(canvas.toDataURL('image/jpeg', 0.9));
            };
            img.src = imageSrc;
        });
    }, [webcamRef, isFrontCamera]);

    return {
        webcamRef,
        isFrontCamera,
        toggleCamera,
        captureWithWatermark
    };
};

import React, { useState, useEffect } from 'react';

const Typewriter = ({ texts, delay = 100, pauseMs = 2000 }) => {
    const [currentText, setCurrentText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);
    const [textIndex, setTextIndex] = useState(0);

    useEffect(() => {
        const type = () => {
            const fullText = texts[textIndex];

            if (isDeleting) {
                setCurrentText(fullText.substring(0, currentText.length - 1));
            } else {
                setCurrentText(fullText.substring(0, currentText.length + 1));
            }

            if (!isDeleting && currentText === fullText) {
                setTimeout(() => setIsDeleting(true), pauseMs);
            } else if (isDeleting && currentText === '') {
                setIsDeleting(false);
                setTextIndex((prev) => (prev + 1) % texts.length);
            }
        };

        const timer = setTimeout(type, isDeleting ? delay / 2 : delay);

        return () => clearTimeout(timer);
    }, [currentText, isDeleting, texts, textIndex, delay, pauseMs]);

    return (
        <span className="typewriter">
            {currentText}
            <span className="cursor">|</span>
        </span>
    );
};

export default Typewriter;

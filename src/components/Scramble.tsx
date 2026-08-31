import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

const CHARS = "█▓▒#%@$&01AHD";

interface ScrambleProps {
    text: string;
    className?: string;
}

export default function Scramble({ text, className }: ScrambleProps) {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, margin: "-10%" });
    const reduceMotion = useReducedMotion();
    const [display, setDisplay] = useState(text);

useEffect(() => {
    if (!inView) return;
    if (reduceMotion) {
        setDisplay(text);
        return;
    }
    let frame = 0;
    const timer = window.setInterval(() => {
        frame += 1;
        const solved = Math.floor(frame / 2);
        let out = "";
    for (let i = 0; i < text.length; i += 1) {
        out +=
            i < solved || text[i] === " "
            ? text[i]
            : CHARS[Math.floor(Math.random() * CHARS.length)];
    }
    setDisplay(out);
    if (solved >= text.length) {
        window.clearInterval(timer);
        setDisplay(text);
    }
    }, 28);
    return () => window.clearInterval(timer);
}, [inView, reduceMotion, text]);

return (
    <span ref={ref} className={className}>
        {display}
    </span>
    );
}
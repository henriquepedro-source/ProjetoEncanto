import type { SVGProps } from 'react';

export const Icons = {
    Garland: (props: SVGProps<SVGSVGElement>) => (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 100 20"
            {...props}
        >
            <path d="M0 10 C 20 0, 30 20, 50 10 C 70 0, 80 20, 100 10" fill="none" stroke="currentColor" strokeWidth="0.5"/>
            <circle cx="10" cy="6" r="1" fill="currentColor"/>
            <circle cx="40" cy="14" r="1" fill="currentColor"/>
            <circle cx="60" cy="6" r="1" fill="currentColor"/>
            <circle cx="90" cy="14" r="1" fill="currentColor"/>
            <circle cx="25" cy="13" r="1" fill="currentColor"/>
            <circle cx="75" cy="3" r="1" fill="currentColor"/>
        </svg>
    ),
};

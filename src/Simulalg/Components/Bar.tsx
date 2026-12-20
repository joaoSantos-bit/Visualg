import React from 'react';

interface BarProps {
    height: string;
    width: string;
    color: string;
    id: number;
    value: number;
    showLabel: boolean;
}

const Bar = ({ height, width, color, id, value, showLabel }: BarProps) => {
    return (
        <div
            id={`${id}`}
            className="bar"
            role="img"
            aria-label={`Bar ${id}: ${value}`}
            style={{
                height,
                width,
                backgroundColor: color
            }}
        >
            {showLabel && <span className="bar-value">{value}</span>}
        </div>
    );
};

export default Bar;
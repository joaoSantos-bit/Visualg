import React from 'react';

interface BarProps {
    height: string;
    width: string;
    color: string;
    id: number;
}

const Bar = ({ height, width, color, id }: BarProps) => {
    return (
        <div
            id={`${id}`}
            className="bar"
            role="img"
            aria-label={`Bar ${id}`}
            style={{
                height,
                width,
                backgroundColor: color
            }}
        />
    );
};

export default Bar;
import React from 'react';

const Bar = ({ height, width, color, id }) => {
    return (
        <div
            id={`${id}`}
            className="bar"
            aria-hidden="true"
            style={{
                height,
                width,
                backgroundColor: color
            }}
        />
    );
};

export default Bar;
// components/icons/DoubleChevronUp.tsx
// Icône Double Chevron Up - symbole de progression

import React from 'react';
import Svg, { Path } from 'react-native-svg';

interface DoubleChevronUpProps {
    size?: number;
    color?: string;
}

export const DoubleChevronUp: React.FC<DoubleChevronUpProps> = ({ 
    size = 32, 
    color = '#4F46E5' 
}) => {
    return (
        <Svg 
            width={size} 
            height={size} 
            viewBox="0 0 512 512"
        >
            <Path
                d="M140.16,18.1333333 L261.76,139.946667 L140.16,261.76 L109.866667,231.466667 L201.6,139.946667 L109.866667,48.4266667 L140.16,18.1333333 Z M12.16,18.1333333 L133.76,139.946667 L12.16,261.76 L-18.1333333,231.466667 L73.6,139.946667 L-18.1333333,48.4266667 L12.16,18.1333333 Z"
                fill={color}
                transform="translate(134.186667, 108.586667) translate(121.813333, 139.946667) rotate(-90.000000) translate(-121.813333, -139.946667)"
            />
        </Svg>
    );
};

export default DoubleChevronUp;


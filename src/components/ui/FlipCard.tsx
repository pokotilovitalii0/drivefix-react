import React, { useState } from 'react';
import { cn } from '@/lib/utils';

type FlipCardProps = {
	front: React.ReactNode;
	back: React.ReactNode;
	className?: string;
};

const FlipCard: React.FC<FlipCardProps> = ({ front, back, className }) => {
	const [isFlipped, setIsFlipped] = useState(false);

	const perspective = 'perspective-[1000px]';
	const transformStyle = 'transform-style-preserve-3d';
	const backfaceVisibility = 'backface-visibility-hidden';
	const transition = 'transition-transform duration-700';

	return (
		<div
			className={cn("w-full h-48", perspective, className)}
			onMouseEnter={() => setIsFlipped(true)}
			onMouseLeave={() => setIsFlipped(false)}
		>
			<div
				className={cn(
					"relative w-full h-full",
					transformStyle,
					transition,
					isFlipped ? 'transform-rotate-y-180' : ''
				)}
			>
				<div className={cn("absolute w-full h-full", backfaceVisibility)}>
					{front}
				</div>

				<div className={cn("absolute w-full h-full transform-rotate-y-180", backfaceVisibility)}>
					{back}
				</div>
			</div>
		</div>
	);
};

export default FlipCard;
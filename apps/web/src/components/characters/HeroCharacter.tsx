import React from 'react';
import {motion} from 'framer-motion';

interface HeroCharacterProps {
    isAttacking?: boolean,
    equipment?: { weapon: any; helmet: any; armor: any; boots: any }
}

export const HeroCharacter: React.FC<HeroCharacterProps> = ({
                                                                isAttacking = false
                                                            }) => {
    const scale = 2; // 64x64 base scaled to 128x128

    return (
        <motion.div
            className="relative"
            style={{
                width: 64 * scale,
                height: 64 * scale,
                imageRendering: 'pixelated',
            }}
            animate={isAttacking ? {
                x: [0, 20, 0],
                rotate: [0, -5, 0],
            } : {
                y: [0, -3, 0],
            }}
            transition={{duration: isAttacking ? 0.3 : 2.5, repeat: isAttacking ? 0 : Infinity}}
        >
            <svg
                viewBox="0 0 64 64"
                width={64 * scale}
                height={64 * scale}
                style={{imageRendering: 'pixelated'}}
            >
                {/* Helmet top */}
                <rect x="20" y="4" width="24" height="4" fill="#2c3e50"/>
                <rect x="16" y="8" width="32" height="8" fill="#5d6d7e"/>

                {/* Helmet gem */}
                <rect x="30" y="6" width="4" height="4" fill="#f39c12"/>

                {/* Helmet sides */}
                <rect x="14" y="12" width="4" height="12" fill="#34495e"/>
                <rect x="46" y="12" width="4" height="12" fill="#34495e"/>

                {/* Face */}
                <rect x="22" y="16" width="20" height="16" fill="#f5d0c5"/>

                {/* Eyes */}
                <rect x="26" y="22" width="4" height="4" fill="#2c3e50"/>
                <rect x="36" y="22" width="4" height="4" fill="#2c3e50"/>

                {/* Eye shine */}
                <rect x="28" y="22" width="2" height="2" fill="#fff"/>
                <rect x="38" y="22" width="2" height="2" fill="#fff"/>

                {/* Mouth */}
                <rect x="28" y="28" width="8" height="2" fill="#c0392b"/>

                {/* Hair */}
                <rect x="18" y="14" width="4" height="10" fill="#5d4037"/>
                <rect x="42" y="14" width="4" height="10" fill="#5d4037"/>

                {/* Body armor - red */}
                <rect x="18" y="32" width="28" height="20" fill="#c0392b"/>
                <rect x="20" y="34" width="24" height="16" fill="#e74c3c"/>

                {/* Gold decoration */}
                <rect x="30" y="38" width="4" height="8" fill="#f39c12"/>
                <rect x="28" y="40" width="8" height="4" fill="#f1c40f"/>

                {/* Shoulders */}
                <rect x="12" y="32" width="6" height="8" fill="#5d6d7e"/>
                <rect x="46" y="32" width="6" height="8" fill="#5d6d7e"/>

                {/* Arms */}
                <rect x="10" y="40" width="6" height="14" fill="#f5d0c5"/>
                <rect x="48" y="40" width="6" height="14" fill="#f5d0c5"/>

                {/* Gold gauntlets */}
                <rect x="10" y="48" width="6" height="4" fill="#f39c12"/>
                <rect x="48" y="48" width="6" height="4" fill="#f39c12"/>

                {/* Weapon - Sword */}
                <rect x="54" y="16" width="4" height="28" fill="#bdc3c7"/>
                <rect x="52" y="42" width="8" height="4" fill="#f39c12"/>
                <rect x="55" y="10" width="2" height="8" fill="#ecf0f1"/>

                {/* Cape */}
                <rect x="14" y="32" width="4" height="24" fill="#922b21"/>
                <rect x="46" y="32" width="4" height="24" fill="#922b21"/>

                {/* Legs */}
                <rect x="22" y="52" width="8" height="10" fill="#34495e"/>
                <rect x="34" y="52" width="8" height="10" fill="#34495e"/>

                {/* Boots */}
                <rect x="20" y="58" width="12" height="6" fill="#5d4037"/>
                <rect x="32" y="58" width="12" height="6" fill="#5d4037"/>
            </svg>

            {/* Attack effect */}
            {isAttacking && (
                <motion.div
                    className="absolute pointer-events-none"
                    style={{right: -30, top: '20%'}}
                    initial={{opacity: 0, scale: 0.3}}
                    animate={{opacity: [0, 1, 0], scale: [0.3, 1.2, 1.5]}}
                    transition={{duration: 0.3}}
                >
                    <svg width="60" height="60" viewBox="0 0 60 60">
                        <motion.path
                            d="M 10 30 L 50 10 L 40 30 L 50 50 Z"
                            fill="#f39c12"
                            stroke="#fff"
                            strokeWidth="3"
                            initial={{pathLength: 0}}
                            animate={{pathLength: 1}}
                            transition={{duration: 0.2}}
                        />
                    </svg>
                </motion.div>
            )}
        </motion.div>
    );
};

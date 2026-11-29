import { POSES } from '../config/poses.js'

// Общий изменяемый объект: GSAP пишет, useFrame читает.
// React при этом не перерисовывается на каждом кадре.
export const pose = { ...POSES.desktop[0] }

import { useEffect, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Color, DataTexture, MathUtils, MeshPhysicalMaterial, RepeatWrapping, RGBAFormat } from 'three'

/** Зернистая фактура, сгенерированная в коде: даёт рельеф ткани и кожи. */
function makeGrain(size = 128) {
  const data = new Uint8Array(size * size * 4)
  let seed = 7
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  for (let i = 0; i < data.length; i += 4) {
    const v = 80 + random() * 175
    data.set([v, v, v, 255], i)
  }
  const texture = new DataTexture(data, size, size, RGBAFormat)
  texture.wrapS = texture.wrapT = RepeatWrapping
  texture.repeat.set(5, 5)
  texture.generateMipmaps = true
  texture.needsUpdate = true
  return texture
}

/** Один материал обивки; цвет и фактура переходят плавно. */
export function useUpholstery(color, finish) {
  const { material, grain, target } = useMemo(() => {
    const grain = makeGrain()
    const material = new MeshPhysicalMaterial({
      color: color.hex,
      bumpMap: grain,
      bumpScale: finish.bump,
      roughness: finish.roughness,
      sheen: finish.sheen,
      sheenRoughness: 0.8,
      sheenColor: new Color('#ffffff').multiplyScalar(0.25),
      clearcoat: finish.clearcoat,
      clearcoatRoughness: 0.45,
    })
    return { material, grain, target: new Color() }
    // Материал создаётся один раз, дальше меняются только его значения
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(
    () => () => {
      material.dispose()
      grain.dispose()
    },
    [material, grain],
  )

  useFrame((_, dt) => {
    const k = 1 - Math.exp(-6 * Math.min(dt, 0.05))
    material.color.lerp(target.set(color.hex), k)
    for (const key of ['roughness', 'sheen', 'clearcoat']) {
      material[key] = MathUtils.lerp(material[key], finish[key], k)
    }
    material.bumpScale = MathUtils.lerp(material.bumpScale, finish.bump, k)
  })

  return material
}

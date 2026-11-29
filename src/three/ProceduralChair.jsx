import { useEffect, useMemo } from 'react'
import { BoxGeometry, CatmullRomCurve3, Quaternion, Vector3 } from 'three'
import { useUpholstery } from './useUpholstery.js'

/** Подушка: скруглённый бокс с густой сеткой, чтобы его можно было гнуть. */
function cushion(w, h, d, radius, { bend = 0, taper = 0, puff = 0 } = {}) {
  const geometry = new BoxGeometry(w, h, d, 48, 40, 16 + Math.round(d * 24))
  const p = geometry.attributes.position
  const half = new Vector3(w / 2, h / 2, d / 2)
  const r = Math.min(radius, half.x, half.y, half.z)
  const limit = half.clone().subScalar(r)
  const v = new Vector3()
  const core = new Vector3()

  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i)
    // Скругление: точка = ближайшая точка внутреннего бокса + радиус по нормали
    core.copy(v).clamp(limit.clone().negate(), limit)
    v.sub(core).normalize().multiplyScalar(r).add(core)

    let { x, y, z } = v
    const nx = x / half.x
    const ny = y / half.y
    // Мягкая выпуклость сверху
    if (puff && y > 0) y += puff * Math.max(0, 1 - nx * nx) * Math.max(0, 1 - (z / half.z) ** 2)
    x *= 1 - taper * Math.max(0, ny) ** 2
    z += bend * x * x // края спинки обнимают сидящего
    p.setXYZ(i, x, y, z)
  }
  geometry.computeVertexNormals()
  smoothSeams(geometry)
  return geometry
}

/** Усредняет нормали в совпадающих вершинах, убирая швы между гранями бокса. */
function smoothSeams(geometry) {
  const p = geometry.attributes.position
  const n = geometry.attributes.normal
  const key = (i) => [p.getX(i), p.getY(i), p.getZ(i)].map((c) => Math.round(c * 1e4)).join()
  const sums = new Map()
  for (let i = 0; i < p.count; i++) {
    const k = key(i)
    if (!sums.has(k)) sums.set(k, new Vector3())
    sums.get(k).add(new Vector3().fromBufferAttribute(n, i))
  }
  for (let i = 0; i < p.count; i++) {
    const sum = sums.get(key(i)).clone().normalize()
    n.setXYZ(i, sum.x, sum.y, sum.z)
  }
}

/** Коническая ножка между двумя точками. */
function Leg({ from, to }) {
  const { position, quaternion, length } = useMemo(() => {
    const a = new Vector3(...from)
    const b = new Vector3(...to)
    const direction = b.clone().sub(a)
    return {
      position: a.clone().add(b).multiplyScalar(0.5),
      length: direction.length(),
      quaternion: new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), direction.normalize()),
    }
  }, [from, to])

  return (
    <mesh position={position} quaternion={quaternion} castShadow>
      <cylinderGeometry args={[0.048, 0.022, length, 24]} />
      <meshStandardMaterial color="#b9bcc0" metalness={1} roughness={0.28} />
    </mesh>
  )
}

const LEGS = [-1, 1].flatMap((side) => [
  { from: [side * 0.62, 0.012, 0.5], to: [side * 0.43, 0.55, 0.3] },
  { from: [side * 0.6, 0.012, -0.62], to: [side * 0.42, 0.55, -0.32] },
])

export default function ProceduralChair({ color, finish }) {
  const fabric = useUpholstery(color, finish)

  const geometry = useMemo(() => {
    const arm = (side) =>
      new CatmullRomCurve3(
        [
          [0.56, 1.12, -0.45],
          [0.69, 1.02, -0.2],
          [0.7, 0.98, 0.24],
          [0.66, 0.86, 0.42],
          [0.56, 0.56, 0.38],
        ].map(([x, y, z]) => new Vector3(side * x, y, z)),
      )
    return {
      seat: cushion(1.18, 0.24, 1.04, 0.11, { puff: 0.045 }),
      shell: cushion(1.14, 0.09, 0.98, 0.04),
      back: cushion(1.16, 0.86, 0.2, 0.095, { bend: 0.5, taper: 0.14 }),
      arms: [arm(-1), arm(1)],
    }
  }, [])

  useEffect(
    () => () => [geometry.seat, geometry.shell, geometry.back].forEach((g) => g.dispose()),
    [geometry],
  )

  const metal = <meshStandardMaterial color="#b9bcc0" metalness={1} roughness={0.28} />
  const wood = <meshStandardMaterial color="#3a2a1f" roughness={0.42} />

  return (
    <group>
      <mesh geometry={geometry.seat} material={fabric} position={[0, 0.69, 0.02]} castShadow receiveShadow />
      <mesh geometry={geometry.shell} position={[0, 0.55, 0]} castShadow>
        {wood}
      </mesh>
      <mesh geometry={geometry.back} material={fabric} position={[0, 1.25, -0.5]} rotation-x={-0.17} castShadow receiveShadow />

      {geometry.arms.map((curve, i) => (
        <mesh key={i} castShadow>
          <tubeGeometry args={[curve, 80, 0.035, 20, false]} />
          {metal}
        </mesh>
      ))}

      {/* Накладки подлокотников */}
      {[-1, 1].map((side) => (
        <mesh key={side} position={[side * 0.7, 1.035, 0.02]} rotation={[Math.PI / 2 + 0.06, 0, 0]} scale={[1.5, 1, 0.65]} castShadow>
          <capsuleGeometry args={[0.052, 0.34, 8, 24]} />
          {wood}
        </mesh>
      ))}

      {/* Опоры спинки */}
      {[-0.28, 0.28].map((x) => (
        <mesh key={x} position={[x, 0.76, -0.55]} rotation-x={-0.22} castShadow>
          <cylinderGeometry args={[0.026, 0.026, 0.46, 20]} />
          {metal}
        </mesh>
      ))}

      {LEGS.map((leg, i) => (
        <Leg key={i} {...leg} />
      ))}
    </group>
  )
}

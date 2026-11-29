/** Низкий каменный диск. Верхняя грань на уровне пола модели (y = 0). */
export default function Podium() {
  return (
    <mesh position-y={-0.09} receiveShadow>
      <cylinderGeometry args={[1.15, 1.18, 0.17, 96]} />
      <meshStandardMaterial color="#d6d3cd" roughness={0.85} />
    </mesh>
  )
}

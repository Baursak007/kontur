import { Environment, Lightformer } from '@react-three/drei'

/**
 * Студийный свет. Environment собирается из Lightformer-панелей прямо в коде,
 * без загрузки HDRI. Свой HDR: <Environment files="/studio.hdr" />.
 */
export default function Lights() {
  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight
        position={[3, 5, 4]}
        intensity={1.6}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
      />
      <Environment resolution={256}>
        {/* Верхний софтбокс */}
        <Lightformer form="rect" intensity={2.2} position={[0, 4, 1]} rotation-x={Math.PI / 2} scale={[6, 3, 1]} />
        {/* Мягкая заливка слева */}
        <Lightformer form="rect" intensity={1.1} position={[-4, 1, 2]} rotation-y={Math.PI / 2} scale={[4, 3, 1]} />
        {/* Контровая полоса справа — блик на металле */}
        <Lightformer form="rect" intensity={3} position={[4, 2, -2]} rotation-y={-Math.PI / 2} scale={[4, 0.5, 1]} />
        <Lightformer form="ring" intensity={0.8} color="#cfd8e6" position={[0, 2, -5]} scale={2} />
      </Environment>
    </>
  )
}

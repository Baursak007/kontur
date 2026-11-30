/**
 * Загрузка модели .glb / .gltf. Положите файл в public/models/chair.glb.
 *
 * ЭКСПОРТ ИЗ BLENDER
 * 1. Поставьте кресло на пол (низ на Z = 0), передняя часть смотрит в -Y Blender
 *    (вид спереди, клавиша Numpad 1).
 * 2. Ctrl+A → All Transforms (применить масштаб и поворот).
 * 3. Материал обивки назовите "Upholstery" (или Fabric / Leather) — тогда его
 *    перекрасит конфигуратор. Если на нём есть цветная Base Color текстура,
 *    цвет умножается на неё: для точных цветов сделайте обивку без неё.
 * 4. File → Export → glTF 2.0:
 *      Format: glTF Binary (.glb)
 *      Include: Selected Objects
 *      Transform: +Y Up — включено
 *      Data → Mesh: Apply Modifiers, UVs, Normals
 *      Compression: включить Draco, уровень 6
 * 5. Цель: до ~100–150 тыс. треугольников, текстуры до 2048 px, файл до 5–8 МБ.
 *
 * ИЗ ФОТО ЧЕРЕЗ AI
 * Tripo3D (tripo3d.ai), Meshy (meshy.ai) или Luma Genie, если он вам доступен.
 * Загрузите фото одного предмета на ровном фоне, ракурс 3/4, скачайте GLB.
 * Проверьте лицензию на коммерческое использование на своём тарифе.
 * AI обычно отдаёт один материал на всю модель: чтобы красить только обивку,
 * выделите её грани в Blender и назначьте отдельный материал "Upholstery".
 *
 * DRACO: декодер по умолчанию drei берёт с CDN Google. Для работы офлайн
 * скопируйте node_modules/three/examples/jsm/libs/draco/gltf/ в public/draco/
 * и замените второй аргумент useGLTF(url, true) на useGLTF(url, '/draco/').
 */
import { useEffect, useMemo } from 'react'
import { useGLTF } from '@react-three/drei'
import { Box3, Vector3 } from 'three'
import { MODEL } from '../config/product.js'
import { useUpholstery } from './useUpholstery.js'

export default function GltfChair({ url, color, finish }) {
  const { scene } = useGLTF(url, true)
  const upholstery = useUpholstery(color, finish)

  // Копия сцены + приведение к нужной высоте, центрирование и «на пол»
  const model = useMemo(() => {
    const object = scene.clone(true)
    object.updateMatrixWorld(true)
    const box = new Box3().setFromObject(object)
    const size = box.getSize(new Vector3())
    const center = box.getCenter(new Vector3())
    const scale = Math.min(
      MODEL.height / (size.y || 1),
      (MODEL.width ?? 1.6) / (Math.max(size.x, size.z) || 1),
    )
    return { object, scale, offset: [-center.x, -box.min.y, -center.z] }
  }, [scene])

  // Подмена материалов обивки с сохранением карт рельефа и AO модели
  useEffect(() => {
    const originals = []
    const matches = (m) => MODEL.upholsteryNames.some((n) => m.name.toLowerCase().includes(n))

    model.object.traverse((node) => {
      if (!node.isMesh) return
      node.castShadow = node.receiveShadow = true
      const list = [node.material].flat()
      if (!list.some(matches)) return
      originals.push([node, node.material])
      const source = list.find(matches)
      if (source.map) upholstery.map = source.map
      if (source.normalMap) {
        upholstery.normalMap = source.normalMap
        upholstery.normalScale.copy(source.normalScale)
        upholstery.bumpMap = null
      }
      if (source.aoMap) upholstery.aoMap = source.aoMap
      upholstery.needsUpdate = true
      const next = list.map((m) => (matches(m) ? upholstery : m))
      node.material = Array.isArray(node.material) ? next : next[0]
    })

    // В режиме разработки: имена материалов модели видны в консоли (F12)
    if (import.meta.env.DEV) {
      const names = new Set()
      model.object.traverse((n) => n.isMesh && [n.material].flat().forEach((m) => names.add(m.name)))
      console.info('Материалы модели:', [...names].join(', '))
    }

    if (!originals.length) {
      console.warn(`В модели нет материала с именем из списка: ${MODEL.upholsteryNames.join(', ')}`)
    }
    return () => originals.forEach(([node, material]) => (node.material = material))
  }, [model, upholstery])

  return (
    <group rotation-y={MODEL.rotationY} scale={model.scale}>
      <primitive object={model.object} position={model.offset} />
    </group>
  )
}

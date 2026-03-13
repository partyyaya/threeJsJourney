import * as THREE from 'three'

console.log(THREE)
/**
 場景就像一個容器。你把物件、模型、粒子、燈光等放進去，然後在某個時候請Three.js渲染那個場景。
 要建立場景，請使用 Scene 類別
 */
const scene = new THREE.Scene()
// Group 是一種可以包含多個物件的容器。你可以將物件加入 Group
// 可以對 Group 進行整體的旋轉、縮放、平移等操作，而不需要對每個物件進行個別的操作
const group = new THREE.Group()
group.scale.y = 2
group.rotation.y = 0.2
scene.add(group)

const cube1 = new THREE.Mesh(
    new THREE.BoxGeometry(1, 1, 1),
    new THREE.MeshBasicMaterial({ color: 0xff0000 })
)
cube1.position.x = - 1.5
group.add(cube1)

const cube2 = new THREE.Mesh(
    new THREE.BoxGeometry(1, 1, 1),
    new THREE.MeshBasicMaterial({ color: 0xff0000 })
)
cube2.position.x = 0
group.add(cube2)

const cube3 = new THREE.Mesh(
    new THREE.BoxGeometry(1, 1, 1),
    new THREE.MeshBasicMaterial({ color: 0xff0000 })
)
cube3.position.x = 1.5
group.add(cube3)
// AxesHelper 會顯示三條對應 x、y、z 軸的線，每條線從場景中心開始，朝相應方向延伸
// 可以只指定線長作為參數
const axesHelper = new THREE.AxesHelper(2)
scene.add(axesHelper)

// 設定場景大小
const sizes = {
  width: 800,
  height: 600
}

// 建立相機，我們使用 PerspectiveCamera 類別。
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height)
// Three.js將前/後軸視為 。positionxyz z要將攝影機往後移動，我們需要為該屬性提供正值
// 建立變數後，你可以在任何地方做，但必須在渲染前完成
camera.position.z = 3
// 可以讓物件看某個東西。物件會自動將軸向你提供的目標旋轉
// camera.lookAt(new THREE.Vector3(0, -0.5, 0))
camera.lookAt(group.position)
scene.add(camera)

// 獲取畫布
const canvas = document.querySelector('canvas.webgl')

// 建立渲染器
const renderer = new THREE.WebGLRenderer({
    canvas: canvas
})
// 設定渲染器大小
renderer.setSize(sizes.width, sizes.height)
// 渲染場景
renderer.render(scene, camera)
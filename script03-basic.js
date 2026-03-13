import * as THREE from 'three'

console.log(THREE)
/**
 場景就像一個容器。你把物件、模型、粒子、燈光等放進去，然後在某個時候請Three.js渲染那個場景。
 要建立場景，請使用 Scene 類別
 */
const scene = new THREE.Scene()
// 建立幾何體，我們使用 BoxGeometry 類別，前三個參數對應盒子大小。
const boxGeometry = new THREE.BoxGeometry(1, 1, 1)
// 建立材質時，我們使用 MeshBasicMaterial 類別，並設定一個參數：一個包含所有選項的物件。我們只需要指定它的屬性。{}color
const boxMaterial = new THREE.MeshBasicMaterial({ color: 0xff0000 })
// 要建立最終的網格，我們使用 Mesh 類別，並將 和 作為參數傳送。geometrymaterial
const box = new THREE.Mesh(boxGeometry, boxMaterial)
// 通常認為y軸向上，z軸向後，x軸向右，等價於 box.position.set(0.7, - 0.6, 1)
// box.position.x = 0.7
// box.position.y = -0.5
// box.position.z = 1
// 改變這些數值，物件就會開始相應地縮放
// box.scale.x = 2
// box.scale.y = 0.25
// box.scale.z = 0.5
// 改變這些數值，物件就會開始相應地旋轉
// 使用 Math.PI 會轉 180 度(半圈)
box.rotation.x = Math.PI * 0.25
box.rotation.y = Math.PI * 0.25
// 可以改變旋轉的順序
// 雖然歐拉比較容易理解，順序可能會造成問題。也是為什麼大多數引擎和 3D 軟體會使用另一種解決方案，稱為 Quaternion。
// box.rotation.reorder('YXZ')
// 將網格加入場景：add(...)
scene.add(box)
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
camera.lookAt(box.position)
scene.add(camera)

// 可以得到向量的長度
console.log('box.position.length()', box.position.length())
// 可以從另一個 Vector3 取得距離（建立相機後一定要用這段程式碼）：
console.log('box.position.distanceTo(camera.position)', box.position.distanceTo(camera.position))
// 可以將其數值正規化（意即將向量長度縮短為單位，但保持其方向）
// console.log('box.position.normalize()', box.position.normalize())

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
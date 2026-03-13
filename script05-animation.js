import * as THREE from 'three'
import gsap from 'gsap'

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
// 將網格加入場景：add(...)
scene.add(box)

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

// 獲取畫布
const canvas = document.querySelector('canvas.webgl')

// 建立渲染器
const renderer = new THREE.WebGLRenderer({
    canvas: canvas
})
// 設定渲染器大小
renderer.setSize(sizes.width, sizes.height)

// 取得當前時間
// let time = Date.now()
// // 渲染場景
// // renderer.render(scene, camera)
// // requestAnimationFrame 會在下一幀執行你提供的函式
// // 通過傳遞 tick 函式，我們可以讓瀏覽器在下一幀執行 tick 函式
// const tick = () => {
//     // 調整幀率
//     const currentTime = Date.now()
//     const deltaTime = currentTime - time
//     time = currentTime
//     // 印出 deltaTime，大概會是16，已代表螢幕更新一次的時間(60fps)
//     console.log('deltaTime', deltaTime)
//     // Update objects
//     box.rotation.y += 0.01 * deltaTime
//     // 渲染場景
//     renderer.render(scene, camera)
//     // 在下一幀執行 tick 函式
//     window.requestAnimationFrame(tick)
// }

// const timer = new THREE.Timer()
// const tick = (timestamp) => {
//   /**
//    * Three.js內建了 Timer，可以處理時間計算。
//    * 每一幀先呼叫 update(timestamp)，再透過 getElapsed() 取得經過秒數。
//    */
//   timer.update(timestamp)
//   const elapsedTime = timer.getElapsed()

//   // box.rotation.y = elapsedTime
//   // Update objects
//   box.position.x = Math.cos(elapsedTime)
//   box.position.y = Math.sin(elapsedTime)
//   // 讓相機看著 box
//   camera.lookAt(box.position)
//   // 渲染場景
//   renderer.render(scene, camera)
//   // 在下一幀執行 tick 函式
//   window.requestAnimationFrame(tick)
// }

// 想用非常特定的方式來動畫場景，可以使用 gsap
gsap.to(box.position, { duration: 1, delay: 1, x: 2 })
const tick = () => {
  // 渲染場景
  renderer.render(scene, camera)
  // 在下一幀執行 tick 函式
  window.requestAnimationFrame(tick)
}
  
// 第一次執行 tick 函式
tick()
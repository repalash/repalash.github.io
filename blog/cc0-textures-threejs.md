# CC0 Textures three.js

> A three.js loader that turns cc0textures.com PBR material zips into MeshStandardMaterial or MeshPhysicalMaterial parameters, by direct link or by name search.

- Author: Palash Bansal (https://repalash.com/about)
- Published: 2021-05-15
- Tags: three.js, pbr, cc0textures, materials
- Canonical: https://repalash.com/blog/cc0-textures-threejs

---

PBR Material Loader for three.js using cc0textures.com

Github https://github.com/repalash/cc0textures-threejs

### PBR Material loader from cc0textures.

Demo -
https://repalash.github.io/cc0textures-threejs/

![alt text](https://raw.githubusercontent.com/repalash/cc0textures-threejs/master/example/demo1.png "Metal")

Browse over 1000 PBR materials from cc0textures.com and use as `MeshStandardMaterial` or `MeshStandardMaterial` in three.js.

## Usage
Copy the files [cc0_threejs_loader.js](https://raw.githubusercontent.com/repalash/cc0textures-threejs/master/src/cc0_threejs_loader.js) and [cc0textures_helper.js](https://raw.githubusercontent.com/repalash/cc0textures-threejs/master/src/cc0textures_helper.js) to your project.

Sample load material directly from the link (Get it from cc0textures.com)
```javascript
var mesh;
var loader = new CC0MaterialLoader();
loader.load('https://cdn3.struffelproductions.com/file/CC0-Textures/download/Ground019_01fsyirl/Ground019_1K-PNG.zip', (params)=>{
    mesh.material = new MeshStandardMaterial(params);
    // or
    mesh.material = new MeshPhysicalMaterial(params);
});
```
You can also use indirect link like: `https://cc0textures.com/get?file=Ground019_2K-JPG.zip`

![alt text](https://raw.githubusercontent.com/repalash/cc0textures-threejs/master/example/demo2.png "Lava")

It is possible to preload the data and find materials and create dynamic links (like in the example). The get complete data from [src/data](https://github.com/repalash/cc0textures-threejs/tree/master/src/data)
```javascript
var mesh;
var materials_data = `Ground019,01fsyirl,1K-JPG|1K-PNG\nTiles064,nzs0hgad,1K-JPG\nRocks005,fsrk453n,1K-JPG`;

var loader = new CC0MaterialLoader(new THREE.LoadingManager(), materials_data);
loader.findAndLoad('ground', (params)=>{
    mesh.material = new MeshStandardMaterial(params);
    // or
    mesh.material = new MeshPhysicalMaterial(params);
})
```

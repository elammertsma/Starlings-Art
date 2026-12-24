// What `import ... from 'three'` gets in a scene bundle (scripts/build-scene3d.js): the page's
// own three.js, the global THREE that assets/vendor/three.r188.js defines, in place of a second
// copy in the bundle. One engine and one renderer for the flock and the scene.
if (typeof THREE === 'undefined') throw new Error('3D scene: load vendor/three.r188.js before the scene script');
module.exports = THREE;

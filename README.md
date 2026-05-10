# Load Models with R3F — Three.js Journey

Quick recap of what I learned in the **Load Models with React Three Fiber** lesson from [Three.js Journey](https://threejsjourney.com/) by Bruno Simon.

## What this project covers

This project explores how to load and display 3D assets in a React Three Fiber scene using helper tools from `@react-three/drei`. It includes static model loading, compressed model workflow, animation playback, and asynchronous loading UX.

- **Model loading with `useGLTF`** for `.gltf` and `.glb` assets.
- **Asynchronous rendering with `Suspense`** and a custom fallback placeholder.
- **Animation control with `useAnimations`** on an imported Fox rig.
- **Interactive animation switching** through Leva controls.
- **Typed model components** generated from glTF with `gltfjsx`.
- **Preloading strategy** using `useGLTF.preload(...)` to reduce visible loading delays.

## What I built

- Set up a `Canvas` scene with camera config and shadow support.
- Added lights (`directionalLight` + `ambientLight`) and a shadow receiver floor.
- Loaded a burger model with `useGLTF` and rendered it with `<primitive />`.
- Used a generated `Hamburger` component with typed `nodes` and `materials`.
- Wrapped model loading in `Suspense` and displayed a `Placeholder` while assets load.
- Loaded and displayed an animated Fox model.
- Retrieved animation clips with `useAnimations` and played the selected action.
- Added Leva UI controls to switch Fox animations in real time.

## What I learned

### 1) How to load 3D assets in React Three Fiber

- `useGLTF(path)` handles model fetching and parsing in a React-friendly way.
- You can render the loaded scene directly with `<primitive object={gltf.scene} />`.
- Keeping model logic in dedicated components makes scenes easier to scale.

### 2) How async model loading fits React patterns

- Model loading is asynchronous, so React `Suspense` is a natural fit.
- A fallback component avoids blank or broken-looking startup states.
- This improves perceived quality while heavier assets are loading.

### 3) Why preloading matters for UX

- `useGLTF.preload(...)` allows fetching assets before they are needed on screen.
- This can reduce waiting time when the component actually mounts.
- Preloading is a simple optimization with immediate visual impact.

### 4) How to work with generated glTF components

- `gltfjsx` can convert a model into reusable JSX meshes.
- Generated typings for `nodes` and `materials` make model usage safer in TypeScript.
- This is useful when you want direct control over sub-meshes and materials.

### 5) How to control imported animations

- `useAnimations(animations, scene)` exposes animation actions by clip name.
- Reset/fade/play patterns help transitions feel smooth when changing clips.
- A small UI (Leva) is enough to test and debug animation states quickly.

### 6) Scene polish still matters with loaded assets

- Correct lighting and shadows make imported models look believable.
- Orbit controls improve exploration and presentation during development.
- Even in a loading-focused lesson, composition and staging matter.

## Run the project

```bash
npm install
npm run dev
```

## Credits

Part of the **Three.js Journey** course by Bruno Simon.

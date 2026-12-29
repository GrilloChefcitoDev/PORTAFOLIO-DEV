import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { Pause, Play, RotateCcw, Grid } from 'lucide-react';
import type { Model3DAsset } from '../types/studio';

interface ModelCanvas3DProps {
  asset: Model3DAsset;
  reducedMotion: boolean;
}

export default function ModelCanvas3D({ asset, reducedMotion }: ModelCanvas3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rootGroupRef = useRef<THREE.Group | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [autoRotate, setAutoRotate] = useState(!reducedMotion);
  const [wireframe, setWireframe] = useState(false);

  const autoRotateRef = useRef(autoRotate);
  autoRotateRef.current = autoRotate;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
    } catch {
      setError('Tu navegador o dispositivo no tiene WebGL activo. Se muestra la vista previa estática.');
      setLoading(false);
      return;
    }

    const width = el.clientWidth || 640;
    const height = el.clientHeight || 430;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    el.innerHTML = '';
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#090C09');

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.05, 100);
    camera.position.set(...asset.cameraPosition);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.minDistance = 1.5;
    controls.maxDistance = 14;
    controls.autoRotate = autoRotateRef.current;
    controls.autoRotateSpeed = 1.4;
    controlsRef.current = controls;

    // 3-point architectural lighting
    const hemi = new THREE.HemisphereLight('#FFF8EE', '#263042', 1.15);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight('#FFFFFF', 2.0);
    keyLight.position.set(5, 8, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(asset.accentColor, 1.1);
    rimLight.position.set(-6, 4, -5);
    scene.add(rimLight);

    const gridHelper = new THREE.GridHelper(10, 14, '#4B7A12', '#1C251C');
    gridHelper.position.y = -1.35;
    scene.add(gridHelper);

    const loader = new GLTFLoader();
    let mixer: THREE.AnimationMixer | null = null;
    let disposed = false;
    let rafId = 0;
    const clock = new THREE.Clock();

    setLoading(true);
    setError(null);

    loader.load(
      asset.file,
      (gltf) => {
        if (disposed) return;
        const model = gltf.scene;

        // Ocultar planos de fondo / postes de escena gigantes que distorsionan el encuadre del modelo principal
        if (asset.id === 'camioneta-f100') {
          const toRemove: THREE.Object3D[] = [];
          model.traverse((obj) => {
            if (obj.name === 'Plano' || obj.name === 'Poste') {
              toRemove.push(obj);
            }
          });
          toRemove.forEach((obj) => obj.parent?.remove(obj));
        }

        // Normalize bounding box to fit comfortably inside studio stage
        const box = new THREE.Box3().setFromObject(model);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);

        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const scale = (3.1 / maxDim) * asset.autoScale;
        model.scale.setScalar(scale);

        const scaledBox = new THREE.Box3().setFromObject(model);
        const scaledCenter = new THREE.Vector3();
        scaledBox.getCenter(scaledCenter);
        model.position.sub(scaledCenter);
        model.position.y += 0.1;

        const wrapper = new THREE.Group();
        wrapper.add(model);
        rootGroupRef.current = wrapper;
        scene.add(wrapper);

        if (gltf.animations && gltf.animations.length > 0 && !reducedMotion) {
          mixer = new THREE.AnimationMixer(model);
          const action = mixer.clipAction(gltf.animations[0]);
          action.play();
        }

        setLoading(false);
      },
      undefined,
      () => {
        if (disposed) return;
        setError('No se pudo cargar el archivo 3D (.glb). Se muestra la vista previa alternativa.');
        setLoading(false);
      }
    );

    const handleResize = () => {
      if (!el || disposed) return;
      const w = el.clientWidth || 640;
      const h = el.clientHeight || 430;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    const animate = () => {
      if (disposed) return;
      rafId = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      if (mixer) mixer.update(delta);
      controls.autoRotate = autoRotateRef.current;
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      controls.dispose();
      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const mesh = obj as THREE.Mesh;
          mesh.geometry?.dispose();
          if (Array.isArray(mesh.material)) {
            mesh.material.forEach((m) => m.dispose());
          } else {
            mesh.material?.dispose();
          }
        }
      });
      renderer.dispose();
    };
  }, [asset, reducedMotion]);

  useEffect(() => {
    const group = rootGroupRef.current;
    if (!group) return;
    group.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        mats.forEach((m) => {
          if ('wireframe' in m) {
            (m as THREE.MeshStandardMaterial).wireframe = wireframe;
          }
        });
      }
    });
  }, [wireframe]);

  const handleResetView = () => {
    if (cameraRef.current && controlsRef.current) {
      cameraRef.current.position.set(...asset.cameraPosition);
      controlsRef.current.target.set(0, 0, 0);
      controlsRef.current.update();
    }
  };

  if (error) {
    return (
      <div
        className="viewer-frame"
        style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '1.5rem', textAlign: 'center', color: '#EAF4EE' }}
      >
        <img
          src={asset.fallbackImage}
          alt={asset.title}
          style={{ maxHeight: '240px', borderRadius: '8px', marginBottom: '1rem', objectFit: 'contain' }}
        />
        <p style={{ maxWidth: '42ch', margin: 0, fontSize: '0.9rem' }}>{error}</p>
      </div>
    );
  }

  return (
    <div className="viewer-frame">
      <div
        ref={containerRef}
        style={{ width: '100%', height: '430px' }}
        role="img"
        aria-label={`Visor 3D interactivo de ${asset.title}. Arrastra para rotar y usa la rueda para acercar.`}
      />

      {loading && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'grid',
            placeItems: 'center',
            background: 'rgba(20, 23, 28, 0.85)',
            color: '#F3F0E8',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.85rem',
          }}
        >
          Cargando geometría glTF ({asset.stats})...
        </div>
      )}

      <div className="viewer-toolbar">
        <span className="viewer-chip">Arrastra para rotar · Rueda para zoom</span>
        <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="viewer-chip"
            onClick={() => setAutoRotate((v) => !v)}
            aria-pressed={autoRotate}
          >
            {autoRotate ? <Pause size={13} aria-hidden="true" /> : <Play size={13} aria-hidden="true" />}
            {autoRotate ? 'Pausar giro' : 'Girar'}
          </button>
          <button
            type="button"
            className="viewer-chip"
            onClick={() => setWireframe((v) => !v)}
            aria-pressed={wireframe}
          >
            <Grid size={13} aria-hidden="true" />
            Malla
          </button>
          <button type="button" className="viewer-chip" onClick={handleResetView}>
            <RotateCcw size={13} aria-hidden="true" />
            Centrar
          </button>
        </div>
      </div>
    </div>
  );
}

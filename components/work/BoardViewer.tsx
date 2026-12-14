"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Interactive viewer for a GLB model (e.g. a KiCad PCB export). three.js and its
 * loaders are imported only when the viewer mounts, so the page stays light
 * until a visitor opens it.
 */
export function BoardViewer({ src, label }: { src: string; label: string }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import("three");
      const { GLTFLoader } = await import("three/examples/jsm/loaders/GLTFLoader.js");
      const { OrbitControls } = await import("three/examples/jsm/controls/OrbitControls.js");
      if (disposed) return;

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      host.appendChild(renderer.domElement);
      renderer.domElement.className = "block h-full w-full touch-none";

      const scene = new THREE.Scene();
      scene.add(new THREE.HemisphereLight(0xffffff, 0x3a3a46, 2.2));
      const key = new THREE.DirectionalLight(0xffffff, 2.4);
      key.position.set(1, 2, 1.5);
      scene.add(key);
      const fill = new THREE.DirectionalLight(0xffffff, 0.8);
      fill.position.set(-1.5, 0.5, -1);
      scene.add(fill);

      const camera = new THREE.PerspectiveCamera(35, 1, 0.0001, 100);
      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.enablePan = false;
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      controls.autoRotate = !reduceMotion;
      controls.autoRotateSpeed = 1.2;
      controls.addEventListener("start", () => {
        controls.autoRotate = false;
      });

      const resize = () => {
        const { clientWidth: w, clientHeight: h } = host;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      const observer = new ResizeObserver(resize);
      observer.observe(host);
      resize();

      let frame = 0;
      const loop = () => {
        frame = requestAnimationFrame(loop);
        controls.update();
        renderer.render(scene, camera);
      };

      new GLTFLoader().load(
        src,
        (gltf) => {
          if (disposed) return;
          const model = gltf.scene;
          // Centre the board and frame the camera on it at a three-quarter angle.
          const box = new THREE.Box3().setFromObject(model);
          const size = box.getSize(new THREE.Vector3());
          const center = box.getCenter(new THREE.Vector3());
          model.position.sub(center);
          scene.add(model);
          const radius = size.length() / 2;
          const distance = radius / Math.sin((camera.fov * Math.PI) / 360);
          camera.position.set(distance * 0.55, distance * 0.6, distance * 0.6);
          camera.near = distance / 100;
          camera.far = distance * 10;
          camera.updateProjectionMatrix();
          controls.minDistance = radius * 0.8;
          controls.maxDistance = distance * 2;
          controls.target.set(0, 0, 0);
          controls.update();
          setStatus("ready");
          loop();
        },
        undefined,
        () => {
          if (!disposed) setStatus("error");
        },
      );

      cleanup = () => {
        cancelAnimationFrame(frame);
        observer.disconnect();
        controls.dispose();
        scene.traverse((object) => {
          const mesh = object as import("three").Mesh;
          mesh.geometry?.dispose();
          const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
          materials.forEach((material) => material?.dispose());
        });
        renderer.dispose();
        renderer.domElement.remove();
      };
    })().catch(() => {
      if (!disposed) setStatus("error");
    });

    return () => {
      disposed = true;
      cleanup();
    };
  }, [src]);

  return (
    <div
      ref={hostRef}
      role="img"
      aria-label={label}
      className="relative h-full w-full cursor-grab active:cursor-grabbing"
    >
      {status !== "ready" ? (
        <p className="absolute inset-0 grid place-items-center text-sm text-zinc-700 in-[html.dark]:text-zinc-200">
          {status === "loading" ? "Loading 3D board…" : "The 3D board could not be loaded."}
        </p>
      ) : null}
    </div>
  );
}

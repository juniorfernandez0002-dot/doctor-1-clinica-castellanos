import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface ThreePrecisionCanvasProps {
  variant?: 'light' | 'dark';
  className?: string;
}

/**
 * Hardware-accelerated Three.js WebGL 3D architectural precision sculpture.
 * Renders concentric geodesic rings, faceted bronze core, and micro-telemetry
 * lattice reacting smoothly to pointer parallax.
 */
export const ThreePrecisionCanvas: React.FC<ThreePrecisionCanvasProps> = ({
  variant = 'dark',
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let animationFrameId = 0;

    try {
      const width = container.clientWidth || 600;
      const height = container.clientHeight || 500;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
      camera.position.z = 6.2;

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(width, height);
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const bronzeHex = variant === 'dark' ? 0xc8aa7e : 0x9a7b4f;
      const wireHex = variant === 'dark' ? 0xdfc69c : 0x111418;

      // Studio 3-point lighting for realistic brushed champagne bronze reflections
      const ambientLight = new THREE.AmbientLight(0xffffff, variant === 'dark' ? 0.65 : 0.9);
      scene.add(ambientLight);

      const keyLight = new THREE.DirectionalLight(0xfff1d6, 2.2);
      keyLight.position.set(5, 5, 5);
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0xc8aa7e, 1.4);
      rimLight.position.set(-5, -3, 3);
      scene.add(rimLight);

      const rootGroup = new THREE.Group();
      scene.add(rootGroup);

      // 1. Inner Faceted Geometric Core (Brushed Bronze Metallic)
      const coreGeo = new THREE.IcosahedronGeometry(1.18, 1);
      const coreMat = new THREE.MeshStandardMaterial({
        color: bronzeHex,
        metalness: 0.78,
        roughness: 0.24,
        flatShading: true,
        transparent: true,
        opacity: variant === 'dark' ? 0.26 : 0.12,
      });
      const coreMesh = new THREE.Mesh(coreGeo, coreMat);
      rootGroup.add(coreMesh);

      // 2. Outer Architectural Wireframe Mesh (Precision Aesthetic Lattice)
      const latticeGeo = new THREE.IcosahedronGeometry(1.52, 2);
      const latticeMat = new THREE.MeshBasicMaterial({
        color: wireHex,
        wireframe: true,
        transparent: true,
        opacity: variant === 'dark' ? 0.18 : 0.08,
      });
      const latticeMesh = new THREE.Mesh(latticeGeo, latticeMat);
      rootGroup.add(latticeMesh);

      // 3. Dual Geodesic Orbital Precision Rings
      const ringGeo1 = new THREE.TorusGeometry(2.05, 0.014, 16, 100);
      const ringMat = new THREE.MeshStandardMaterial({
        color: bronzeHex,
        metalness: 0.85,
        roughness: 0.2,
        transparent: true,
        opacity: variant === 'dark' ? 0.65 : 0.32,
      });
      const ring1 = new THREE.Mesh(ringGeo1, ringMat);
      ring1.rotation.x = Math.PI / 2.8;
      ring1.rotation.y = Math.PI / 7;
      rootGroup.add(ring1);

      const ringGeo2 = new THREE.TorusGeometry(2.45, 0.01, 16, 120);
      const ringMat2 = new THREE.MeshBasicMaterial({
        color: wireHex,
        transparent: true,
        opacity: variant === 'dark' ? 0.28 : 0.14,
      });
      const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
      ring2.rotation.x = -Math.PI / 3.2;
      ring2.rotation.y = -Math.PI / 5;
      rootGroup.add(ring2);

      // 4. Subtle Micro-Coordinate Particle Constellation
      const particleCount = 110;
      const posArray = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount; i++) {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const radius = 1.9 + Math.random() * 1.1;
        posArray[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
        posArray[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
        posArray[i * 3 + 2] = radius * Math.cos(phi);
      }
      const particleGeo = new THREE.BufferGeometry();
      particleGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
      const particleMat = new THREE.PointsMaterial({
        size: 0.035,
        color: bronzeHex,
        transparent: true,
        opacity: variant === 'dark' ? 0.55 : 0.28,
      });
      const particles = new THREE.Points(particleGeo, particleMat);
      rootGroup.add(particles);

      // Pointer parallax tracking
      let targetX = 0;
      let targetY = 0;
      const handlePointerMove = (e: MouseEvent) => {
        const rect = container.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        targetX = Math.max(-1, Math.min(1, nx)) * 0.35;
        targetY = Math.max(-1, Math.min(1, ny)) * 0.25;
      };
      window.addEventListener('mousemove', handlePointerMove, { passive: true });

      const handleResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth || 600;
        const h = container.clientHeight || 500;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener('resize', handleResize);

      const clock = new THREE.Clock();
      const animate = () => {
        animationFrameId = requestAnimationFrame(animate);
        const t = clock.getElapsedTime();

        coreMesh.rotation.y = t * 0.22;
        coreMesh.rotation.x = t * 0.12;
        latticeMesh.rotation.y = -t * 0.14;
        latticeMesh.rotation.z = t * 0.08;
        ring1.rotation.z = t * 0.18;
        ring2.rotation.z = -t * 0.13;
        particles.rotation.y = t * 0.06;

        // Smooth lerp to cursor parallax
        rootGroup.rotation.y += (targetX - rootGroup.rotation.y) * 0.04;
        rootGroup.rotation.x += (targetY - rootGroup.rotation.x) * 0.04;

        renderer?.render(scene, camera);
      };
      animate();

      return () => {
        cancelAnimationFrame(animationFrameId);
        window.removeEventListener('mousemove', handlePointerMove);
        window.removeEventListener('resize', handleResize);
        coreGeo.dispose();
        coreMat.dispose();
        latticeGeo.dispose();
        latticeMat.dispose();
        ringGeo1.dispose();
        ringMat.dispose();
        ringGeo2.dispose();
        ringMat2.dispose();
        particleGeo.dispose();
        particleMat.dispose();
        renderer?.dispose();
        if (renderer?.domElement && renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    } catch {
      return undefined;
    }
  }, [variant]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    />
  );
};

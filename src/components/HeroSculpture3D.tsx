import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface HeroSculpture3DProps {
  theme: 'obsidian' | 'ivory';
  className?: string;
}

export const HeroSculpture3D: React.FC<HeroSculpture3DProps> = ({
  theme,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const width = container.clientWidth || 680;
    const height = container.clientHeight || 680;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = theme === 'obsidian' ? 1.35 : 1.12;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 8.8);

    const isDark = theme === 'obsidian';

    // Studio & Jewelry-grade 3D Lighting
    const ambientLight = new THREE.AmbientLight(isDark ? 0xfff3e2 : 0xfaf5ef, isDark ? 1.15 : 1.5);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffe9cc, isDark ? 3.2 : 2.6);
    keyLight.position.set(5.5, 6.5, 6.5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(isDark ? 0xd4a977 : 0x9a6b4c, isDark ? 2.6 : 1.9);
    rimLight.position.set(-6, -4, 3.5);
    scene.add(rimLight);

    // Interactive Cursor-Tracking Point Light in 3D space
    const cursorLight = new THREE.PointLight(isDark ? 0xffd7a3 : 0xc89b7b, isDark ? 4.5 : 2.5, 16);
    cursorLight.position.set(2, 2, 4.5);
    scene.add(cursorLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Inner Glowing Jewel Core
    const innerCoreGeo = new THREE.OctahedronGeometry(0.68, 0);
    const innerCoreMat = new THREE.MeshStandardMaterial({
      color: isDark ? 0xe5be8e : 0xb38256,
      emissive: isDark ? 0x61411f : 0x2b1d12,
      emissiveIntensity: isDark ? 0.65 : 0.25,
      metalness: 0.9,
      roughness: 0.15,
    });
    const innerCore = new THREE.Mesh(innerCoreGeo, innerCoreMat);
    rootGroup.add(innerCore);

    // 2. Outer Faceted Crystal Shell
    const outerShellGeo = new THREE.IcosahedronGeometry(1.26, 1);
    const outerShellMat = new THREE.MeshPhysicalMaterial({
      color: isDark ? 0x26211c : 0xf7f2eb,
      metalness: isDark ? 0.22 : 0.1,
      roughness: 0.12,
      transmission: 0.55,
      thickness: 1.2,
      transparent: true,
      opacity: isDark ? 0.78 : 0.86,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      flatShading: true,
    });
    const outerShell = new THREE.Mesh(outerShellGeo, outerShellMat);
    rootGroup.add(outerShell);

    // 3. Delicate Gold Geodesic Wireframe
    const wireGeo = new THREE.IcosahedronGeometry(1.34, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: isDark ? 0xd4a977 : 0x9a6b4c,
      wireframe: true,
      transparent: true,
      opacity: isDark ? 0.36 : 0.28,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    rootGroup.add(wireMesh);

    // Metallic Ring Materials
    const goldMat = new THREE.MeshStandardMaterial({
      color: isDark ? 0xdcb484 : 0xa87650,
      metalness: 0.88,
      roughness: 0.18,
    });

    const champagneMat = new THREE.MeshStandardMaterial({
      color: isDark ? 0xf2dec4 : 0xcfb499,
      metalness: 0.78,
      roughness: 0.26,
    });

    const pearlMat = new THREE.MeshPhysicalMaterial({
      color: 0xfdfbf7,
      metalness: 0.08,
      roughness: 0.14,
      clearcoat: 1.0,
    });

    // 4. Four Gyroscopic Orbital Rings
    const ring1Geo = new THREE.TorusGeometry(1.98, 0.026, 28, 160);
    const ring1 = new THREE.Mesh(ring1Geo, goldMat);
    ring1.rotation.set(Math.PI * 0.32, Math.PI * 0.14, 0);
    rootGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(2.48, 0.019, 24, 180);
    const ring2 = new THREE.Mesh(ring2Geo, champagneMat);
    ring2.rotation.set(-Math.PI * 0.28, Math.PI * 0.26, Math.PI * 0.08);
    rootGroup.add(ring2);

    const ring3Geo = new THREE.TorusGeometry(2.98, 0.015, 24, 180);
    const ring3 = new THREE.Mesh(ring3Geo, goldMat);
    ring3.rotation.set(Math.PI * 0.44, -Math.PI * 0.2, -Math.PI * 0.1);
    rootGroup.add(ring3);

    const ring4Geo = new THREE.TorusGeometry(3.46, 0.01, 20, 180);
    const ring4 = new THREE.Mesh(ring4Geo, champagneMat);
    ring4.rotation.set(-Math.PI * 0.15, -Math.PI * 0.36, Math.PI * 0.22);
    rootGroup.add(ring4);

    // 5. Orbiting Pearl & Diamond Satellites
    const sphereNodeGeo = new THREE.SphereGeometry(0.11, 24, 24);
    const diamondNodeGeo = new THREE.OctahedronGeometry(0.12, 0);

    const sat1 = new THREE.Mesh(sphereNodeGeo, pearlMat);
    sat1.position.set(1.98, 0, 0);
    ring1.add(sat1);

    const sat2 = new THREE.Mesh(diamondNodeGeo, goldMat);
    sat2.position.set(-1.98, 0, 0);
    ring1.add(sat2);

    const sat3 = new THREE.Mesh(diamondNodeGeo, champagneMat);
    sat3.position.set(0, 2.48, 0);
    ring2.add(sat3);

    const sat4 = new THREE.Mesh(sphereNodeGeo, pearlMat);
    sat4.position.set(-2.98, 0, 0);
    ring3.add(sat4);

    const sat5 = new THREE.Mesh(diamondNodeGeo, goldMat);
    sat5.position.set(0, -3.46, 0);
    ring4.add(sat5);

    // 6. Floating 3D Starlight / Champagne Dust Halo
    const particleCount = 85;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const radius = 2.1 + Math.random() * 2.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particlesMat = new THREE.PointsMaterial({
      color: isDark ? 0xe8c396 : 0x9a6b4c,
      size: isDark ? 0.052 : 0.045,
      transparent: true,
      opacity: isDark ? 0.65 : 0.45,
    });
    const particles = new THREE.Points(particlesGeo, particlesMat);
    rootGroup.add(particles);

    const targetMouse = { x: 0, y: 0 };
    const currentMouse = { x: 0, y: 0 };
    let scrollOffset = 0;

    const handlePointerMove = (e: MouseEvent) => {
      targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const handleScroll = () => {
      scrollOffset = window.scrollY * 0.0009;
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 680;
      const h = container.clientHeight || 680;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);

    let animationFrameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.055;
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.055;

      // Move interactive 3D light with cursor
      cursorLight.position.x = currentMouse.x * 4.5;
      cursorLight.position.y = currentMouse.y * 3.8;

      if (!prefersReducedMotion) {
        innerCore.rotation.y = -t * 0.45;
        innerCore.rotation.x = t * 0.3;

        outerShell.rotation.y = t * 0.2 + scrollOffset;
        outerShell.rotation.x = Math.sin(t * 0.35) * 0.2;

        wireMesh.rotation.y = -t * 0.14;
        wireMesh.rotation.z = t * 0.1;

        ring1.rotation.z = t * 0.28;
        ring2.rotation.z = -t * 0.21;
        ring3.rotation.z = t * 0.15;
        ring4.rotation.z = -t * 0.09;

        particles.rotation.y = t * 0.045;
        particles.rotation.x = Math.sin(t * 0.15) * 0.08;
        rootGroup.position.y = Math.sin(t * 0.85) * 0.1;
      }

      rootGroup.rotation.y = currentMouse.x * 0.42 + scrollOffset * 0.65;
      rootGroup.rotation.x = -currentMouse.y * 0.26;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);

      innerCoreGeo.dispose();
      innerCoreMat.dispose();
      outerShellGeo.dispose();
      outerShellMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      ring1Geo.dispose();
      ring2Geo.dispose();
      ring3Geo.dispose();
      ring4Geo.dispose();
      sphereNodeGeo.dispose();
      diamondNodeGeo.dispose();
      goldMat.dispose();
      champagneMat.dispose();
      pearlMat.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();
      renderer.dispose();

      if (renderer.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [theme]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    />
  );
};

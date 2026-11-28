import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Sparkles, ChevronLeft, ChevronRight, Play, Pause, Layers } from 'lucide-react';

const SHOWCASE_CARDS = [
  {
    id: 1,
    title: 'Alex Rivera',
    role: 'Lead Full Stack Engineer',
    matchScore: 96,
    atsStatus: 'Workday Verified',
    metrics: ['+62% PageSpeed', '$140k Saved', '45k req/sec'],
    color: 0x06b6d4,
    accentHex: '#06b6d4'
  },
  {
    id: 2,
    title: 'Elena Vance',
    role: 'Lead Technical PM',
    matchScore: 94,
    atsStatus: 'Greenhouse Optimized',
    metrics: ['+$18M ARR', '28% Retention', '4 Squads'],
    color: 0x8b5cf6,
    accentHex: '#8b5cf6'
  },
  {
    id: 3,
    title: 'Dr. Marcus Chen',
    role: 'Senior Applied AI Scientist',
    matchScore: 98,
    atsStatus: 'Ashby Semantic 10/10',
    metrics: ['74% Less Hallucination', '65ms P99 Latency', '8 NeurIPS Papers'],
    color: 0x10b981,
    accentHex: '#10b981'
  }
];

export default function Hero3DSlideshow({ onSelectPreset }) {
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoRotating, setIsAutoRotating] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const width = container.clientWidth || 540;
    const height = container.clientHeight || 420;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 7.5;
    camera.position.y = 0.5;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0x06b6d4, 3, 20);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    const violetLight = new THREE.PointLight(0x8b5cf6, 3, 20);
    violetLight.position.set(-5, -3, 3);
    scene.add(violetLight);

    // Card Group (Carousel)
    const cardGroup = new THREE.Group();
    scene.add(cardGroup);

    // Card Geometry & Meshes
    const cardGeo = new THREE.PlaneGeometry(3.2, 4.4);
    const borderGeo = new THREE.RingGeometry(1.8, 1.83, 32);

    const cardMeshes = [];
    const radius = 3.5;
    const numCards = SHOWCASE_CARDS.length;

    SHOWCASE_CARDS.forEach((card, idx) => {
      // Card Front Texture Canvas
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 700;
      const ctx = canvas.getContext('2d');

      // Card Background Gradient
      const grad = ctx.createLinearGradient(0, 0, 512, 700);
      grad.addColorStop(0, '#0f172a');
      grad.addColorStop(1, '#060a12');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 512, 700);

      // Glass Border
      ctx.strokeStyle = card.accentHex;
      ctx.lineWidth = 8;
      ctx.strokeRect(10, 10, 492, 680);

      // Card Header
      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 36px Inter, sans-serif';
      ctx.fillText(card.title, 40, 70);

      ctx.fillStyle = card.accentHex;
      ctx.font = '600 22px Inter, sans-serif';
      ctx.fillText(card.role, 40, 110);

      // ATS Match Badge Pill
      ctx.fillStyle = 'rgba(6, 182, 212, 0.15)';
      ctx.fillRect(40, 150, 432, 75);
      ctx.strokeStyle = card.accentHex;
      ctx.lineWidth = 2;
      ctx.strokeRect(40, 150, 432, 75);

      ctx.fillStyle = card.accentHex;
      ctx.font = 'bold 32px Space Grotesk, sans-serif';
      ctx.fillText(`${card.matchScore}% ATS MATCH`, 60, 200);

      // Platform Badge
      ctx.fillStyle = '#94a3b8';
      ctx.font = '500 20px Inter, sans-serif';
      ctx.fillText(`✓ ${card.atsStatus}`, 40, 270);

      // Key Metrics Lines
      ctx.fillStyle = '#f8fafc';
      ctx.font = '600 22px Space Grotesk, sans-serif';
      ctx.fillText('Impact Metrics:', 40, 330);

      card.metrics.forEach((metric, mIdx) => {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
        ctx.fillRect(40, 360 + mIdx * 65, 432, 50);
        ctx.fillStyle = '#38bdf8';
        ctx.font = '500 20px JetBrains Mono, monospace';
        ctx.fillText(`• ${metric}`, 60, 393 + mIdx * 65);
      });

      // Bottom Bar
      ctx.fillStyle = '#64748b';
      ctx.font = '400 18px Inter, sans-serif';
      ctx.fillText('Resumate 3D Interactive Showcase', 40, 640);

      const texture = new THREE.CanvasTexture(canvas);
      const cardMat = new THREE.MeshStandardMaterial({
        map: texture,
        side: THREE.DoubleSide,
        roughness: 0.2,
        metalness: 0.6
      });

      const mesh = new THREE.Mesh(cardGeo, cardMat);
      const angle = (idx / numCards) * Math.PI * 2;
      mesh.position.x = Math.sin(angle) * radius;
      mesh.position.z = Math.cos(angle) * radius;
      mesh.rotation.y = angle;
      mesh.userData = { index: idx };

      cardGroup.add(mesh);
      cardMeshes.push(mesh);
    });

    // Handle mouse movement for subtle tilt
    let mouseX = 0;
    let mouseY = 0;
    let targetRotationY = 0;

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouseY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    };

    container.addEventListener('mousemove', handleMouseMove);

    // Animation Loop
    let reqId;
    let currentRotation = 0;

    const animate = () => {
      reqId = requestAnimationFrame(animate);

      if (isAutoRotating) {
        cardGroup.rotation.y += 0.004;
      } else {
        cardGroup.rotation.y += (targetRotationY - cardGroup.rotation.y) * 0.05;
      }

      // Parallax camera tilt
      camera.position.x += (mouseX * 0.8 - camera.position.x) * 0.05;
      camera.position.y += (mouseY * 0.5 + 0.5 - camera.position.y) * 0.05;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(reqId);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [isAutoRotating]);

  const nextCard = () => {
    setActiveIndex((prev) => (prev + 1) % SHOWCASE_CARDS.length);
  };

  const prevCard = () => {
    setActiveIndex((prev) => (prev - 1 + SHOWCASE_CARDS.length) % SHOWCASE_CARDS.length);
  };

  const current = SHOWCASE_CARDS[activeIndex];

  return (
    <div style={{ position: 'relative', width: '100%', maxWidth: '580px', margin: '0 auto' }}>
      {/* 3D WebGL Canvas Holder */}
      <div
        ref={containerRef}
        style={{
          width: '100%',
          height: '420px',
          borderRadius: '20px',
          overflow: 'hidden',
          cursor: 'grab'
        }}
      />

      {/* Floating Interactive Controls */}
      <div
        style={{
          position: 'absolute',
          bottom: '12px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          background: 'rgba(15, 23, 42, 0.85)',
          backdropFilter: 'blur(16px)',
          border: '1px solid var(--glass-border)',
          borderRadius: '99px',
          padding: '6px 14px',
          boxShadow: 'var(--shadow-md)',
          zIndex: 10
        }}
      >
        <button
          type="button"
          onClick={prevCard}
          className="btn btn-glass btn-sm"
          style={{ padding: '6px 10px', borderRadius: '99px' }}
          title="Previous 3D Card"
        >
          <ChevronLeft size={16} />
        </button>

        <button
          type="button"
          onClick={() => setIsAutoRotating(!isAutoRotating)}
          className="btn btn-glass btn-sm"
          style={{ padding: '6px 12px', borderRadius: '99px', fontSize: '0.78rem' }}
        >
          {isAutoRotating ? <Pause size={14} /> : <Play size={14} />}
          <span>{isAutoRotating ? 'Pause 3D' : 'Spin 3D'}</span>
        </button>

        <button
          type="button"
          onClick={nextCard}
          className="btn btn-glass btn-sm"
          style={{ padding: '6px 10px', borderRadius: '99px' }}
          title="Next 3D Card"
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}

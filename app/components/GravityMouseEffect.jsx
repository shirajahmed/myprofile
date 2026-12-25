"use client";

import { useEffect, useRef } from "react";
import styles from "./GravityMouseEffect.module.css";

const CONFIG = {
  MAX_OBJECTS: 40,
  MAX_GRAVITY: 6.0,
  IDLE_THRESHOLD: 1.5,
  GRAVITY_INCREASE_RATE: 0.14,
  HOLD_GRAVITY_RATE: 1.8,
  GRAVITY_DECREASE_RATE: 0.94,
  CREATE_ON_MOVE_CHANCE: 0.3,
  CREATE_ON_MOVE_MIN_SPEED: 2,
  VANISH_SPEED: 0.045,
  MOUSE_SMOOTHING: 0.18,
  PARTICLE_SPEED_MULTIPLIER: 1.4,
  CREATE_ON_IDLE_CHANCE: 0.045,
  VANISH_DISTANCE: 16,
  CONSTELLATION_DIST: 80,
};

// Theme-synced RGB palettes (Royal Violet, Indigo, Cyan, Fuchsia, Soft Violet)
const DARK_PALETTE = [
  [124, 58, 237], // #7c3aed Royal Violet
  [99, 102, 241], // #6366f1 Indigo
  [66, 220, 245], // Cyan highlight
  [217, 70, 239], // Fuchsia accent
  [167, 139, 250], // #a78bfa Soft Violet
];

const LIGHT_PALETTE = [
  [109, 40, 217], // #6d28d9 Deep Violet
  [79, 70, 229], // #4f46e5 Deep Indigo
  [14, 165, 233], // Sky Blue
  [192, 38, 211], // Deep Fuchsia
  [124, 58, 237], // Royal Violet
];

export default function GravityMouseEffect() {
  const canvasRef = useRef(null);
  const mouseVisualizerRef = useRef(null);
  const gravityFlashRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isTouchOnly = window.matchMedia("(pointer: coarse)").matches;
    if (prefersReducedMotion || isTouchOnly) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const mouseVisualizer = mouseVisualizerRef.current;
    const gravityFlash = gravityFlashRef.current;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let isDark = document.documentElement.classList.contains("dark");

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();

    // Watch light/dark theme toggle automatically
    const themeObserver = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains("dark");
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const getPalette = () => (isDark ? DARK_PALETTE : LIGHT_PALETTE);

    const mouse = {
      x: width / 2,
      y: height / 2,
      targetX: width / 2,
      targetY: height / 2,
      smoothX: width / 2,
      smoothY: height / 2,
      idleStartTime: null,
      isIdle: false,
      idleTime: 0,
      isHolding: false,
      holdStartTime: 0,
      gravity: 1.0,
      velocityX: 0,
      velocityY: 0,
      isMouseOverPage: true,
      isHoveringInteractive: false,
      magnetTarget: null,
      hasFlashed: false,
      attractionPhase: 0,
      lastParticleCreateTime: 0,
    };

    let scrollImpulse = 0;
    let lastScrollY = window.scrollY;

    // Expanding click shockwaves & black-hole supernova rings
    const shockwaves = [];

    // Active black-hole singularity collapse state
    const blackHole = {
      active: false,
      startTime: 0,
      duration: 950,
      x: width / 2,
      y: height / 2,
      rotation: 0,
    };

    class Particle {
      constructor(x, y, vx, vy) {
        this.x = x !== undefined ? x : Math.random() * width;
        this.y = y !== undefined ? y : Math.random() * height;
        this.size = Math.random() * 2.8 + 1.8;
        this.speedX =
          vx !== undefined
            ? vx
            : (Math.random() - 0.5) * CONFIG.PARTICLE_SPEED_MULTIPLIER;
        this.speedY =
          vy !== undefined
            ? vy
            : (Math.random() - 0.5) * CONFIG.PARTICLE_SPEED_MULTIPLIER;
        this.colorIdx = Math.floor(Math.random() * DARK_PALETTE.length);
        this.opacity = Math.random() * 0.55 + 0.32;
        this.isVanishing = false;
        this.vanishProgress = 0;
        this.attractionForce = 0;
        this.baseSpeed =
          (Math.random() * 0.011 + 0.007) * CONFIG.PARTICLE_SPEED_MULTIPLIER;
        this.orbitRadius = Math.random() * 60 + 30;
        this.orbitAngle = Math.random() * Math.PI * 2;
        this.orbitSpeed = Math.random() * 0.04 + 0.022;
        this.isOrbiting = false;
        this.creationTime = performance.now();
      }

      update(now) {
        const dx = mouse.smoothX - this.x;
        const dy = mouse.smoothY - this.y;
        const distSq = dx * dx + dy * dy;
        const distance = Math.sqrt(distSq);

        if (distance < CONFIG.VANISH_DISTANCE && !this.isVanishing) {
          this.isVanishing = true;
        }

        // Apply scroll drift impulse gently
        if (Math.abs(scrollImpulse) > 0.01) {
          this.speedY += scrollImpulse * 0.08;
        }

        // Damping & organic float
        this.speedX *= 0.96;
        this.speedY *= 0.96;
        const timeAlive = now - this.creationTime;
        this.speedX += Math.sin(timeAlive * 0.001 + this.x * 0.01) * 0.005;
        this.speedY += Math.cos(timeAlive * 0.001 + this.y * 0.01) * 0.005;

        const pulling = mouse.isIdle || mouse.isHolding;

        if (
          mouse.attractionPhase === 0 &&
          pulling &&
          mouse.gravity > 1.2
        ) {
          // Phase 0: Orbiting around cursor
          if (!this.isOrbiting) {
            this.isOrbiting = true;
            this.orbitAngle = Math.atan2(dy, dx);
          }

          if (distance > this.orbitRadius * 1.5) {
            const targetX =
              mouse.smoothX + Math.cos(this.orbitAngle) * this.orbitRadius;
            const targetY =
              mouse.smoothY + Math.sin(this.orbitAngle) * this.orbitRadius;
            const tdx = targetX - this.x;
            const tdy = targetY - this.y;
            const tdist = Math.hypot(tdx, tdy);

            if (tdist > 5) {
              const force =
                this.baseSpeed * Math.min(1, tdist / 80) * mouse.gravity * 0.45;
              this.speedX += (tdx / tdist) * force;
              this.speedY += (tdy / tdist) * force;
            }
          } else {
            this.orbitAngle += this.orbitSpeed * (mouse.gravity * 0.42);
            const targetX =
              mouse.smoothX + Math.cos(this.orbitAngle) * this.orbitRadius;
            const targetY =
              mouse.smoothY + Math.sin(this.orbitAngle) * this.orbitRadius;
            const orbitDx = targetX - this.x;
            const orbitDy = targetY - this.y;
            const orbitDist = Math.hypot(orbitDx, orbitDy);

            if (orbitDist > 2) {
              this.speedX += (orbitDx / orbitDist) * 0.09;
              this.speedY += (orbitDy / orbitDist) * 0.09;
            }

            this.orbitRadius = Math.max(14, 90 - (mouse.gravity - 1) * 13);
          }
        } else if (mouse.attractionPhase === 1 && distance > 0) {
          // Phase 1: Strong spiral pull
          this.isOrbiting = false;
          this.attractionForce = Math.min(1, this.attractionForce + 0.05);
          if (distance > CONFIG.VANISH_DISTANCE * 0.7) {
            const gravityFactor = Math.min(1.2, (mouse.gravity - 1) / 2.8);
            const pull = this.baseSpeed * this.attractionForce * gravityFactor * 1.15;
            // Slight tangential swirl for black-hole spiral look
            const swirl = pull * 0.35;
            this.speedX += (dx / distance) * pull - (dy / distance) * swirl;
            this.speedY += (dy / distance) * pull + (dx / distance) * swirl;
          }
        } else if (mouse.attractionPhase === 2 && distance > 0) {
          // Phase 2: Singularity black-hole suction
          this.isOrbiting = false;
          this.attractionForce = Math.min(1, this.attractionForce + 0.08);
          if (distance > CONFIG.VANISH_DISTANCE * 0.4) {
            const pull = this.baseSpeed * this.attractionForce * 1.9;
            const swirl = pull * 0.45;
            this.speedX += (dx / distance) * pull - (dy / distance) * swirl;
            this.speedY += (dy / distance) * pull + (dx / distance) * swirl;
          }
        } else {
          this.attractionForce = Math.max(0, this.attractionForce - 0.04);
        }

        if (this.isVanishing) {
          this.vanishProgress += CONFIG.VANISH_SPEED;
          this.size *= 0.91;
          this.opacity *= 0.87;
          if (this.vanishProgress >= 1) return false;
        }

        this.x += this.speedX;
        this.y += this.speedY;

        const buffer = 25;
        if (this.x < -buffer) this.x = width + buffer;
        else if (this.x > width + buffer) this.x = -buffer;
        if (this.y < -buffer) this.y = height + buffer;
        else if (this.y > height + buffer) this.y = -buffer;

        return true;
      }

      draw(palette) {
        if (this.opacity < 0.05) return;
        const [r, g, b] = palette[this.colorIdx];
        const alphaBoost = isDark ? 1 : 0.78;

        // Soft outer glow
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size * 2.1, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${this.opacity * 0.2 * alphaBoost})`;
        ctx.fill();

        // Main particle
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${this.opacity * alphaBoost})`;
        ctx.fill();

        // Crisp inner specular dot
        if (this.opacity > 0.4 && isDark) {
          ctx.beginPath();
          ctx.arc(
            this.x - this.size * 0.12,
            this.y - this.size * 0.12,
            this.size * 0.45,
            0,
            Math.PI * 2
          );
          ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity * 0.65})`;
          ctx.fill();
        }
      }
    }

    const particles = [];
    let animationId = null;
    let mouseMoveTimeout = null;
    let flashResetTimeout = null;
    let flashHideTimeout = null;
    let lastAllVanishTime = performance.now();
    let particleCreationCounter = 0;
    let lastVisKey = "";

    const createParticles = (count, x, y, burstSpeed = 0) => {
      const now = performance.now();
      if (now - mouse.lastParticleCreateTime < 40 && count > 4 && !burstSpeed) {
        return;
      }
      for (let i = 0; i < count; i++) {
        if (particles.length >= CONFIG.MAX_OBJECTS) break;
        if (burstSpeed > 0) {
          const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
          const spd = burstSpeed * (0.6 + Math.random() * 0.7);
          particles.push(
            new Particle(x, y, Math.cos(angle) * spd, Math.sin(angle) * spd)
          );
        } else {
          particles.push(new Particle(x, y));
        }
      }
      mouse.lastParticleCreateTime = now;
    };

    const spawnShockwave = (x, y, maxRadius = 150, rgb = [124, 58, 237]) => {
      shockwaves.push({
        x,
        y,
        radius: 10,
        maxRadius,
        opacity: 0.75,
        rgb,
        lineWidth: 2.5,
      });
    };

    const repulseParticlesFrom = (x, y, radius, strength) => {
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const dx = p.x - x;
        const dy = p.y - y;
        const dist = Math.hypot(dx, dy);
        if (dist > 0 && dist < radius) {
          const force = (1 - dist / radius) * strength;
          p.speedX += (dx / dist) * force;
          p.speedY += (dy / dist) * force;
          p.isOrbiting = false;
        }
      }
    };

    const triggerBlackHoleFinale = (x, y, now) => {
      if (blackHole.active) return;
      blackHole.active = true;
      blackHole.startTime = now;
      blackHole.x = x;
      blackHole.y = y;
      blackHole.rotation = 0;

      // Subtle screen-edge flash
      if (gravityFlash && !mouse.hasFlashed) {
        mouse.hasFlashed = true;
        gravityFlash.style.opacity = "0.65";
        gravityFlash.style.borderColor = "rgba(124, 58, 237, 0.7)";
        gravityFlash.style.boxShadow = "0 0 80px 30px rgba(99, 102, 241, 0.3)";

        flashHideTimeout = window.setTimeout(() => {
          if (gravityFlash) gravityFlash.style.opacity = "0";
        }, 700);
        flashResetTimeout = window.setTimeout(() => {
          mouse.hasFlashed = false;
        }, 1600);
      }

      // Twin supernova rings
      spawnShockwave(x, y, 220, [167, 139, 250]);
      spawnShockwave(x, y, 140, [66, 220, 245]);
    };

    const drawBlackHoleSingularity = (now) => {
      if (!blackHole.active) return;
      const elapsed = now - blackHole.startTime;
      const t = Math.min(1, elapsed / blackHole.duration);

      blackHole.rotation += 0.14;

      // Phase A: Accretion disk glow & shrinking event horizon
      const coreRadius = t < 0.55 ? 28 * (1 - t * 0.4) : 28 * Math.max(0, 1 - (t - 0.55) / 0.45);
      const ringAlpha = Math.sin(t * Math.PI) * (isDark ? 0.85 : 0.65);

      ctx.save();
      ctx.translate(blackHole.x, blackHole.y);
      ctx.rotate(blackHole.rotation);

      // Spinning accretion ellipse 1 (Violet)
      ctx.beginPath();
      ctx.ellipse(0, 0, coreRadius * 2.2, coreRadius * 0.8, 0, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(124, 58, 237, ${ringAlpha})`;
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Spinning accretion ellipse 2 (Cyan)
      ctx.rotate(Math.PI / 3);
      ctx.beginPath();
      ctx.ellipse(0, 0, coreRadius * 1.9, coreRadius * 0.65, 0, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(66, 220, 245, ${ringAlpha * 0.85})`;
      ctx.lineWidth = 1.8;
      ctx.stroke();

      // Deep event horizon core
      if (coreRadius > 2) {
        const grad = ctx.createRadialGradient(0, 0, 1, 0, 0, coreRadius);
        grad.addColorStop(0, "rgba(6, 4, 14, 0.95)");
        grad.addColorStop(0.65, "rgba(76, 29, 149, 0.85)");
        grad.addColorStop(1, "rgba(124, 58, 237, 0)");
        ctx.beginPath();
        ctx.arc(0, 0, coreRadius, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      }

      ctx.restore();

      // Finish finale & burst new particles outward like a white-hole supernova
      if (t >= 1) {
        blackHole.active = false;
        mouse.gravity = 1.0;
        mouse.attractionPhase = 0;
        spawnShockwave(blackHole.x, blackHole.y, 260, [124, 58, 237]);
        createParticles(24, blackHole.x, blackHole.y, 5.2);
        lastAllVanishTime = now;
      }
    };

    const drawShockwaves = () => {
      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const sw = shockwaves[i];
        sw.radius += (sw.maxRadius - sw.radius) * 0.12 + 2.2;
        sw.opacity *= 0.91;

        if (sw.opacity < 0.03 || sw.radius >= sw.maxRadius) {
          shockwaves.splice(i, 1);
          continue;
        }

        const [r, g, b] = sw.rgb;
        ctx.beginPath();
        ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${sw.opacity})`;
        ctx.lineWidth = sw.lineWidth * sw.opacity;
        ctx.stroke();
      }
    };

    const drawConstellations = () => {
      if (mouse.attractionPhase !== 0 || particles.length < 2) return;
      const maxDistSq = CONFIG.CONSTELLATION_DIST * CONFIG.CONSTELLATION_DIST;
      const lineRgb = isDark ? "167, 139, 250" : "109, 40, 217";
      const baseAlpha = isDark ? 0.18 : 0.12;

      ctx.lineWidth = 0.8;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < maxDistSq) {
            const alpha = (1 - distSq / maxDistSq) * baseAlpha;
            ctx.strokeStyle = `rgba(${lineRgb}, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
    };

    const updateAttractionPhase = () => {
      if (!mouse.isIdle && !mouse.isHolding) {
        mouse.attractionPhase = 0;
        return;
      }
      if (mouse.gravity < 2.5) mouse.attractionPhase = 0;
      else if (mouse.gravity < 4.5) mouse.attractionPhase = 1;
      else mouse.attractionPhase = 2;
    };

    const updateVisualizer = (scale, phase, opacity) => {
      if (!mouseVisualizer) return;

      mouseVisualizer.style.transform = `translate3d(${mouse.smoothX}px, ${mouse.smoothY}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;

      const visKey = `${phase}:${Math.round(scale * 10)}:${isDark ? 1 : 0}`;
      if (visKey !== lastVisKey) {
        lastVisKey = visKey;
        let color;
        let glow;
        if (phase === 0) {
          color = `rgba(124, 58, 237, ${opacity.toFixed(2)})`; // Royal Violet
          glow = "rgba(124, 58, 237, 0.35)";
        } else if (phase === 1) {
          color = `rgba(245, 152, 66, ${opacity.toFixed(2)})`; // Amber charge
          glow = "rgba(245, 152, 66, 0.42)";
        } else {
          color = `rgba(12, 6, 26, ${Math.min(0.92, opacity + 0.15).toFixed(2)})`; // Dark Black-Hole Core
          glow = "rgba(217, 70, 239, 0.55)";
        }
        mouseVisualizer.style.backgroundColor = color;
        mouseVisualizer.style.boxShadow = `0 0 ${24 + (scale - 1) * 20}px ${10 + (scale - 1) * 10}px ${glow}`;
      }
    };

    const handleMouseMove = (e) => {
      if (!mouse.isMouseOverPage) return;

      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
      mouse.velocityX = mouse.targetX - mouse.x;
      mouse.velocityY = mouse.targetY - mouse.y;
      mouse.x = mouse.targetX;
      mouse.y = mouse.targetY;

      const speed = Math.hypot(mouse.velocityX, mouse.velocityY);
      if (
        speed > CONFIG.CREATE_ON_MOVE_MIN_SPEED &&
        particles.length < CONFIG.MAX_OBJECTS &&
        !blackHole.active
      ) {
        particleCreationCounter++;
        if (particleCreationCounter % 2 === 0) {
          const createChance = Math.min(
            0.5,
            CONFIG.CREATE_ON_MOVE_CHANCE * (speed / 5)
          );
          if (Math.random() < createChance) {
            createParticles(
              1,
              mouse.x - mouse.velocityX * 0.4,
              mouse.y - mouse.velocityY * 0.4
            );
          }
        }
      }

      if (mouseMoveTimeout) clearTimeout(mouseMoveTimeout);

      if (mouse.isIdle && !mouse.isHolding) {
        mouse.isIdle = false;
        mouse.idleTime = 0;
        mouse.idleStartTime = null;
        mouse.attractionPhase = 0;
      }

      mouseMoveTimeout = window.setTimeout(() => {
        mouse.isIdle = true;
        mouse.idleStartTime = performance.now();
      }, CONFIG.IDLE_THRESHOLD * 1000);
    };

    // Click shockwave + burst
    const handleMouseDown = (e) => {
      if (e.button !== 0) return;
      mouse.isHolding = true;
      mouse.holdStartTime = performance.now();
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };

    const handleMouseUp = (e) => {
      if (e.button !== 0) return;
      const heldMs = performance.now() - mouse.holdStartTime;
      mouse.isHolding = false;

      if (heldMs > 300) {
        // Slingshot release after holding black hole
        repulseParticlesFrom(e.clientX, e.clientY, 260, 8.5);
        spawnShockwave(e.clientX, e.clientY, 200, [66, 220, 245]);
        createParticles(6, e.clientX, e.clientY, 4.0);
        mouse.gravity = 1.0;
        mouse.attractionPhase = 0;
      } else {
        // Crisp quick-click shockwave & burst
        repulseParticlesFrom(e.clientX, e.clientY, 170, 5.2);
        spawnShockwave(e.clientX, e.clientY, 140, [124, 58, 237]);
        createParticles(6, e.clientX, e.clientY, 3.2);
      }
    };

    // Scroll velocity drift
    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY;
      lastScrollY = currentY;
      scrollImpulse = Math.max(-18, Math.min(18, -delta * 0.25));
    };

    const handleMouseEnter = () => {
      mouse.isMouseOverPage = true;
      if (mouseVisualizer) mouseVisualizer.style.opacity = "1";
    };

    const handleMouseLeave = () => {
      mouse.isMouseOverPage = false;
      mouse.isHolding = false;
      mouse.isHoveringInteractive = false;
      mouse.magnetTarget = null;
      if (mouseVisualizer) {
        mouseVisualizer.style.opacity = "0.2";
        mouseVisualizer.classList.remove(styles.hoveringInteractive);
      }
    };

    // Magnetic hover detection on buttons, links, inputs & cards
    const INTERACTIVE_SELECTOR =
      'a, button, [role="button"], input, textarea, select, [data-magnetic]';

    const handleMouseOver = (e) => {
      const target = e.target?.closest?.(INTERACTIVE_SELECTOR);
      if (target) {
        mouse.isHoveringInteractive = true;
        const rect = target.getBoundingClientRect();
        // Gently magnetize only toward compact buttons/links (not giant cards)
        if (rect.width <= 260 && rect.height <= 80) {
          mouse.magnetTarget = {
            x: rect.left + rect.width / 2,
            y: rect.top + rect.height / 2,
          };
        } else {
          mouse.magnetTarget = null;
        }
      } else {
        mouse.isHoveringInteractive = false;
        mouse.magnetTarget = null;
      }
    };

    const animate = () => {
      const now = performance.now();
      const palette = getPalette();

      // Subtle magnetic pull toward hovered button/link center
      let aimX = mouse.targetX;
      let aimY = mouse.targetY;
      if (mouse.isHoveringInteractive && mouse.magnetTarget && !mouse.isHolding) {
        aimX = mouse.targetX + (mouse.magnetTarget.x - mouse.targetX) * 0.28;
        aimY = mouse.targetY + (mouse.magnetTarget.y - mouse.targetY) * 0.28;
      }

      mouse.smoothX += (aimX - mouse.smoothX) * CONFIG.MOUSE_SMOOTHING;
      mouse.smoothY += (aimY - mouse.smoothY) * CONFIG.MOUSE_SMOOTHING;
      scrollImpulse *= 0.88;

      // Clear canvas cleanly every frame — ZERO gray/dark trail path
      ctx.clearRect(0, 0, width, height);

      // Update gravity (accelerated when holding mouse button!)
      if (mouse.isHolding && mouse.isMouseOverPage) {
        const holdSec = (now - mouse.holdStartTime) / 1000;
        mouse.gravity = Math.min(
          CONFIG.MAX_GRAVITY,
          Math.max(mouse.gravity, 1.3) + holdSec * CONFIG.HOLD_GRAVITY_RATE * 0.08
        );
        updateAttractionPhase();
      } else if (
        mouse.isIdle &&
        mouse.idleStartTime !== null &&
        mouse.isMouseOverPage
      ) {
        mouse.idleTime = (now - mouse.idleStartTime) / 1000;
        if (mouse.gravity < CONFIG.MAX_GRAVITY) {
          mouse.gravity = Math.min(
            CONFIG.MAX_GRAVITY,
            1.0 + mouse.idleTime * CONFIG.GRAVITY_INCREASE_RATE
          );
        }
        updateAttractionPhase();

        if (
          Math.random() < CONFIG.CREATE_ON_IDLE_CHANCE &&
          particles.length < CONFIG.MAX_OBJECTS &&
          mouse.attractionPhase < 2 &&
          !blackHole.active
        ) {
          const angle = Math.random() * Math.PI * 2;
          const dist = 200 + Math.random() * 100;
          createParticles(
            1,
            mouse.smoothX + Math.cos(angle) * dist,
            mouse.smoothY + Math.sin(angle) * dist
          );
        }
      } else {
        mouse.gravity = Math.max(
          1.0,
          mouse.gravity * CONFIG.GRAVITY_DECREASE_RATE
        );
        mouse.attractionPhase = 0;
      }

      // Update cursor visualizer orb
      if (mouse.isMouseOverPage && mouseVisualizer) {
        const useMagneticRing =
          mouse.isHoveringInteractive &&
          !mouse.isHolding &&
          mouse.attractionPhase === 0;

        mouseVisualizer.classList.toggle(
          styles.hoveringInteractive,
          useMagneticRing
        );

        const gravityRatio = (mouse.gravity - 1) / (CONFIG.MAX_GRAVITY - 1);
        const scale = useMagneticRing ? 0.85 : 1 + gravityRatio * 1.9;
        const opacity =
          mouse.attractionPhase === 0
            ? 0.52 + gravityRatio * 0.2
            : mouse.attractionPhase === 1
              ? 0.68 + gravityRatio * 0.2
              : 0.85;
        updateVisualizer(scale, mouse.attractionPhase, opacity);
      }

      // Constellation hairlines when gravity is calm
      drawConstellations();

      // Update & draw particles
      let vanishedThisFrame = false;
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        if (p.update(now)) {
          p.draw(palette);
        } else {
          particles.splice(i, 1);
          vanishedThisFrame = true;
        }
      }

      // Wavy attraction lines during strong gravity pull
      if (
        (mouse.attractionPhase === 1 || mouse.attractionPhase === 2) &&
        particles.length > 0
      ) {
        const lineCount = Math.min(18, Math.floor(particles.length * 0.45));
        const rgbLine =
          mouse.attractionPhase === 1 ? "245, 152, 66" : "217, 70, 239";

        for (let i = 0; i < lineCount; i++) {
          const p = particles[Math.floor(Math.random() * particles.length)];
          const dx = mouse.smoothX - p.x;
          const dy = mouse.smoothY - p.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < 260 * 260 && p.attractionForce > 0.1) {
            ctx.strokeStyle = `rgba(${rgbLine}, ${p.attractionForce * 0.28})`;
            ctx.lineWidth = p.attractionForce * 2;
            ctx.beginPath();
            const midX = p.x + dx * 0.3 + (Math.random() - 0.5) * 18;
            const midY = p.y + dy * 0.3 + (Math.random() - 0.5) * 18;
            ctx.moveTo(p.x, p.y);
            ctx.quadraticCurveTo(midX, midY, mouse.smoothX, mouse.smoothY);
            ctx.stroke();
          }
        }
      }

      // Draw shockwaves & black hole singularity finale
      drawShockwaves();
      drawBlackHoleSingularity(now);

      // Trigger black hole collapse when all particles are pulled inside!
      if (vanishedThisFrame && particles.length === 0 && !blackHole.active) {
        triggerBlackHoleFinale(mouse.smoothX, mouse.smoothY, now);
      }

      // Fallback auto-respawn if ever empty
      if (
        particles.length === 0 &&
        !blackHole.active &&
        now - lastAllVanishTime > 1600
      ) {
        createParticles(24, mouse.smoothX, mouse.smoothY, 3.6);
        lastAllVanishTime = now;
      }

      if (
        !mouse.isIdle &&
        !mouse.isHolding &&
        !blackHole.active &&
        particles.length < 22 &&
        Math.random() > 0.96
      ) {
        createParticles(1, Math.random() * width, Math.random() * height);
      }

      animationId = requestAnimationFrame(animate);
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (animationId !== null) {
          cancelAnimationFrame(animationId);
          animationId = null;
        }
      } else if (animationId === null) {
        animationId = requestAnimationFrame(animate);
      }
    };

    createParticles(26);
    window.addEventListener("resize", resizeCanvas, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseover", handleMouseOver, { passive: true });
    document.addEventListener("mousedown", handleMouseDown, { passive: true });
    document.addEventListener("mouseup", handleMouseUp, { passive: true });
    document.addEventListener("mouseenter", handleMouseEnter, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave, { passive: true });
    document.addEventListener("visibilitychange", handleVisibilityChange);

    animationId = requestAnimationFrame(animate);

    return () => {
      if (animationId !== null) cancelAnimationFrame(animationId);
      if (mouseMoveTimeout) clearTimeout(mouseMoveTimeout);
      if (flashHideTimeout) clearTimeout(flashHideTimeout);
      if (flashResetTimeout) clearTimeout(flashResetTimeout);
      themeObserver.disconnect();
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return (
    <>
      <div
        className={styles.gravityFlash}
        ref={gravityFlashRef}
        aria-hidden="true"
      />
      <div
        className={styles.mouseVisualizer}
        ref={mouseVisualizerRef}
        aria-hidden="true"
      />
      <canvas
        ref={canvasRef}
        className={styles.gravityCanvas}
        aria-hidden="true"
      />
    </>
  );
}

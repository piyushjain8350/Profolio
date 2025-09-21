import React, { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

interface ThreeDAvatarProps {
  isTyping: boolean;
}

export const ThreeDAvatar: React.FC<ThreeDAvatarProps> = ({ isTyping }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [currentText, setCurrentText] = useState("Hello! Type your message.");

  useEffect(() => {
    const currentMount = mountRef.current;
    if (!currentMount) return;

    // Scene setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000000);
    
    const camera = new THREE.PerspectiveCamera(75, currentMount.clientWidth / currentMount.clientHeight, 0.1, 1000);
    camera.position.set(0, 1.5, 3);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    currentMount.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x404040, 2);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(5, 5, 5);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    scene.add(directionalLight);

    // Add a subtle point light for the laptop screen glow
    const pointLight = new THREE.PointLight(0x00ff00, 1, 10);
    pointLight.position.set(0, 1, 0);
    scene.add(pointLight);

    // Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.minDistance = 2;
    controls.maxDistance = 5;
    controls.maxPolarAngle = Math.PI / 2;

    // Create a simple person model
    const personGroup = new THREE.Group();
    
    // Head
    const headGeometry = new THREE.SphereGeometry(0.2, 32, 32);
    const headMaterial = new THREE.MeshPhongMaterial({ color: 0xffdbac });
    const head = new THREE.Mesh(headGeometry, headMaterial);
    head.position.y = 1.7;
    personGroup.add(head);

    // Body
    const bodyGeometry = new THREE.CylinderGeometry(0.2, 0.3, 0.8, 32);
    const bodyMaterial = new THREE.MeshPhongMaterial({ color: 0x2c3e50 });
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    body.position.y = 1.1;
    personGroup.add(body);

    // Create hands for typing
    const handGeometry = new THREE.BoxGeometry(0.1, 0.1, 0.3);
    const handMaterial = new THREE.MeshPhongMaterial({ color: 0xffdbac });

    // Left hand
    const leftHand = new THREE.Group();
    const leftHandMesh = new THREE.Mesh(handGeometry, handMaterial);
    leftHandMesh.position.set(-0.3, 0.8, 0);
    leftHand.add(leftHandMesh);

    // Add fingers to left hand
    const fingerGeometry = new THREE.CylinderGeometry(0.02, 0.02, 0.2, 32);
    const fingerMaterial = new THREE.MeshPhongMaterial({ color: 0xffdbac });
    
    for (let i = 0; i < 4; i++) {
      const finger = new THREE.Mesh(fingerGeometry, fingerMaterial);
      finger.rotation.x = Math.PI / 2;
      finger.position.set(-0.3 + (i * 0.05), 0.8, 0.1);
      leftHand.add(finger);
    }

    // Right hand
    const rightHand = new THREE.Group();
    const rightHandMesh = new THREE.Mesh(handGeometry, handMaterial);
    rightHandMesh.position.set(0.3, 0.8, 0);
    rightHand.add(rightHandMesh);

    // Add fingers to right hand
    for (let i = 0; i < 4; i++) {
      const finger = new THREE.Mesh(fingerGeometry, fingerMaterial);
      finger.rotation.x = Math.PI / 2;
      finger.position.set(0.3 + (i * 0.05), 0.8, 0.1);
      rightHand.add(finger);
    }

    personGroup.add(leftHand);
    personGroup.add(rightHand);

    // Create a simple laptop model
    const laptopGroup = new THREE.Group();
    
    // Laptop base
    const baseGeometry = new THREE.BoxGeometry(2, 0.1, 1.5);
    const baseMaterial = new THREE.MeshPhongMaterial({ color: 0x333333 });
    const base = new THREE.Mesh(baseGeometry, baseMaterial);
    base.position.y = 0.7;
    laptopGroup.add(base);

    // Laptop screen
    const screenGeometry = new THREE.BoxGeometry(2, 1.2, 0.05);
    const screenMaterial = new THREE.MeshPhongMaterial({ 
      color: 0x111111,
      emissive: 0x00ff00,
      emissiveIntensity: isTyping ? 0.5 : 0.1
    });
    const screen = new THREE.Mesh(screenGeometry, screenMaterial);
    screen.position.y = 1.3;
    screen.position.z = -0.5;
    laptopGroup.add(screen);

    // Add keyboard
    const keyboardGeometry = new THREE.BoxGeometry(1.8, 0.02, 0.8);
    const keyboardMaterial = new THREE.MeshPhongMaterial({ color: 0x222222 });
    const keyboard = new THREE.Mesh(keyboardGeometry, keyboardMaterial);
    keyboard.position.y = 0.75;
    laptopGroup.add(keyboard);

    // Add text to screen using a simple plane with texture
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    if (context) {
      canvas.width = 512;
      canvas.height = 256;
      context.fillStyle = '#000000';
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.font = '48px monospace';
      context.fillStyle = '#00ff00';
      context.fillText(currentText, 20, 100);

      const texture = new THREE.CanvasTexture(canvas);
      const textMaterial = new THREE.MeshBasicMaterial({ map: texture });
      const textGeometry = new THREE.PlaneGeometry(1.5, 0.75);
      const textMesh = new THREE.Mesh(textGeometry, textMaterial);
      textMesh.position.set(0, 1.3, -0.4);
      laptopGroup.add(textMesh);
    }

    scene.add(personGroup);
    scene.add(laptopGroup);

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate);
      
      // Animate hands for typing
      if (isTyping) {
        const time = Date.now() * 0.005;
        
        // Animate left hand
        leftHand.children.forEach((finger, index) => {
          if (finger instanceof THREE.Mesh) {
            finger.rotation.x = Math.sin(time + index * 0.5) * 0.2;
          }
        });

        // Animate right hand
        rightHand.children.forEach((finger, index) => {
          if (finger instanceof THREE.Mesh) {
            finger.rotation.x = Math.sin(time + (index + 2) * 0.5) * 0.2;
          }
        });
      } else {
        // Reset hands to default position
        leftHand.children.forEach(finger => {
          if (finger instanceof THREE.Mesh) {
            finger.rotation.x = 0;
          }
        });
        rightHand.children.forEach(finger => {
          if (finger instanceof THREE.Mesh) {
            finger.rotation.x = 0;
          }
        });
      }

      // Animate laptop screen glow
      if (isTyping) {
        screenMaterial.emissiveIntensity = 0.5 + Math.sin(Date.now() * 0.005) * 0.2;
      } else {
        screenMaterial.emissiveIntensity = 0.1;
      }

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    // Handle window resize
    const handleResize = () => {
      if (currentMount) {
        camera.aspect = currentMount.clientWidth / currentMount.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
      }
    };
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      if (currentMount && renderer.domElement) {
        currentMount.removeChild(renderer.domElement);
      }
      renderer.dispose();
      controls.dispose();
    };
  }, []);

  useEffect(() => {
    if (isTyping) {
      setCurrentText("Typing...");
    } else {
      setCurrentText("Hello! Type your message.");
    }
  }, [isTyping]);

  return (
    <div ref={mountRef} className="relative w-full h-[400px] flex items-center justify-center">
      <div className="absolute top-4 left-4 text-green-400 text-sm font-mono z-10">
        {isTyping ? (
          <span className="animate-pulse">_</span>
        ) : (
          <span>{currentText}</span>
        )}
      </div>
    </div>
  );
}; 
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useLocation } from 'react-router-dom';
import { AsciiEffect } from './AsciiEffect.js';
import { createBackgroundModel, disposeBackgroundModel } from '../visuals/backgroundScenes';

const useAsciiBackground = () => {
  const location = useLocation();
  const targetCameraPosition = useRef(new THREE.Vector3());
  const currentCameraPosition = useRef(new THREE.Vector3());
  const requestedPath = useRef(location.pathname);
  const selectedHomelab = useRef({ hostId: 'central', serviceName: 'MINISTRY' });

  useEffect(() => {
    const container = document.getElementById('Background');
    if (!container) return undefined;

    const width = window.innerWidth;
    const height = window.innerHeight;
    const frustumSize = 1000;
    const camera = new THREE.OrthographicCamera(
      (-frustumSize * width / height) / 2,
      (frustumSize * width / height) / 2,
      frustumSize / 2,
      -frustumSize / 2,
      1,
      8000
    );
    camera.position.set(width / 3, 0, 2000);
    currentCameraPosition.current.copy(camera.position);
    targetCameraPosition.current.copy(camera.position);

    const scene = new THREE.Scene();
    scene.add(new THREE.AmbientLight(0xffffff, 0.5));
    const directionalLight = new THREE.DirectionalLight(0xffffff, 2);
    directionalLight.position.set(200, 200, 200);
    scene.add(directionalLight);
    let activePath = requestedPath.current;
    let modelGroup = createBackgroundModel(activePath);
    modelGroup.userData?.onSelect?.(selectedHomelab.current);
    container.classList.toggle('is-homelab', activePath === '/homelab');
    scene.add(modelGroup);

    const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(0x000000);
    const effect = new AsciiEffect(renderer, ' .,:;!+*%#', {
      invert: true,
      color: true,
      resolution: window.innerWidth <= 640 ? 0.14 : 0.2,
    });
    effect.domElement.style.color = 'white';
    effect.domElement.style.backgroundColor = 'black';
    container.appendChild(effect.domElement);
    effect.setSize(width, height);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frameId;
    let previousFrame = 0;
    let isVisible = !document.hidden;

    const onWindowResize = () => {
      const nextWidth = window.innerWidth;
      const nextHeight = window.innerHeight;
      const aspect = nextWidth / nextHeight;
      camera.left = (-frustumSize * aspect) / 2;
      camera.right = (frustumSize * aspect) / 2;
      camera.top = frustumSize / 2;
      camera.bottom = -frustumSize / 2;
      camera.updateProjectionMatrix();
      effect.setSize(nextWidth, nextHeight);
    };

    const renderFrame = (now) => {
      if (!isVisible) return;
      frameId = window.requestAnimationFrame(renderFrame);
      if (now - previousFrame < 1000 / 24) return;
      previousFrame = now;

      if (activePath !== requestedPath.current) {
        scene.remove(modelGroup);
        disposeBackgroundModel(modelGroup);
        activePath = requestedPath.current;
        modelGroup = createBackgroundModel(activePath);
        modelGroup.userData?.onSelect?.(selectedHomelab.current);
        container.classList.toggle('is-homelab', activePath === '/homelab');
        scene.add(modelGroup);
      }

      if (!reducedMotion.matches) {
        if (modelGroup.userData?.gentleMotion) {
          const t = Date.now();
          modelGroup.rotation.y = Math.sin(t * 0.00018) * 0.05;
          modelGroup.rotation.x = 0.08 + Math.sin(t * 0.00013) * 0.02;
        } else {
          modelGroup.rotation.y += 0.0015;
          modelGroup.rotation.x = Math.sin(Date.now() * 0.00015) * 0.08;
        }
      }
      currentCameraPosition.current.lerp(targetCameraPosition.current, 0.05);
      camera.position.copy(currentCameraPosition.current);
      camera.lookAt(scene.position);
      if (!modelGroup.userData?.centered) {
        camera.position.x += window.innerWidth / 3;
      }
      effect.render(scene, camera);
    };

    const onVisibilityChange = () => {
      isVisible = !document.hidden;
      if (isVisible && frameId === undefined) {
        frameId = window.requestAnimationFrame(renderFrame);
      }
      if (!isVisible && frameId !== undefined) {
        window.cancelAnimationFrame(frameId);
        frameId = undefined;
      }
    };

    const onHomelabSelect = (event) => {
      if (!event?.detail) return;
      selectedHomelab.current = event.detail;
      modelGroup.userData?.onSelect?.(event.detail);
    };

    window.addEventListener('resize', onWindowResize);
    window.addEventListener('homelab:select', onHomelabSelect);
    document.addEventListener('visibilitychange', onVisibilityChange);
    frameId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('resize', onWindowResize);
      window.removeEventListener('homelab:select', onHomelabSelect);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      if (effect.domElement.parentNode === container) {
        container.removeChild(effect.domElement);
      }
      disposeBackgroundModel(modelGroup);
      renderer.dispose();
    };
  }, []);

  useEffect(() => {
    requestedPath.current = location.pathname;
    switch (location.pathname) {
      case '/work':
        targetCameraPosition.current.set(-400, 200, 1600);
        break;
      case '/about':
        targetCameraPosition.current.set(500, 800, 1600);
        break;
      case '/homelab':
        targetCameraPosition.current.set(0, 240, 1800);
        break;
      default:
        targetCameraPosition.current.set(window.innerWidth / 3, 0, 2000);
    }
  }, [location.pathname]);
};

export default useAsciiBackground;

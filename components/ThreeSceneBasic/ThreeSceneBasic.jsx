"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function ThreeSceneBasic() {
    const mountRef = useRef(null);

    useEffect(() => {
        const mount = mountRef.current;

        //scene
        const scene = new THREE.Scene();

        //camera
        const camera = new THREE.PerspectiveCamera(75, mount.clientWidth / mount.clientHeight, 0.1, 1000);
        camera.position.z = 5;

        //renderer
        const renderer = new THREE.WebGLRenderer({ antialias: true })
        renderer.setSize(mount.clientWidth, mount.clientHeight)
        mount.appendChild(renderer.domElement);
        
        //geometry
        const geometry = new THREE.BoxGeometry(1, 1, 1);

        //material
        const material = new THREE.MeshStandardMaterial({ color: "#4e7cff", roughness: 0.4, metalness: 0.2 })
        
        const cube = new THREE.Mesh(geometry, material);
        scene.add(cube);

        //light
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
        scene.add(ambientLight);

        const directionLight = new THREE.DirectionalLight(0xfffff, 1);
        directionLight.position.set(2, 2, 2);
        scene.add(directionLight);

        //animation
        const animation = () => {
            cube.rotation.x += 0.01;
            cube.rotation.y += 0.01;

            renderer.render(scene, camera);
            requestAnimationFrame(animation);
        }
        
        animation();

        return () => {
            mount.removeChild(renderer.domElement)
        };
    }, []);

    return (<div ref={mountRef} style={{ width: "100%", height: "400px", background: "#111" }}></div>)
};



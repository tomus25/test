'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import { motion } from 'framer-motion';
import { useRef } from 'react';
import * as THREE from 'three';

function Receipt({ i=0 }: { i?: number }){
  const ref = useRef<THREE.Mesh>(null!);
  useFrame((state) => {
    const t = state.clock.getElapsedTime() + i * 0.3;
    if(ref.current){
      ref.current.rotation.x = Math.sin(t/2) * 0.2;
      ref.current.rotation.y = Math.cos(t/3) * 0.3;
    }
  });
  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={1}>
      <mesh ref={ref} position={[Math.sin(i)*1.8, Math.cos(i*1.2)*1.2, -i*0.1]}>
        <planeGeometry args={[0.8, 1.2, 16, 16]} />
        <meshStandardMaterial color={'white'} roughness={0.8} metalness={0.0} />
      </mesh>
    </Float>
  );
}

function Lights(){
  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[2,2,2]} intensity={1.2} />
      <directionalLight position={[-2,1,-2]} intensity={0.5} color={'#7C3AED'} />
    </>
  );
}

export default function Hero3D(){
  return (
    <div className="relative bg-elliptic">
      <Canvas className="absolute inset-0" camera={{ position: [0,0,4], fov: 50 }}>
        <Lights/>
        {Array.from({length: 12}).map((_,i)=> <Receipt key={i} i={i} />)}
      </Canvas>
      <div className="relative section min-h-[80svh] grid place-items-center text-center">
        <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{duration:.6}} className="max-w-3xl">
          <img src="/logo.svg" alt="ReceiptVault" className="mx-auto w-56 svg-soft"/>
          <h1 className="h0 mt-6">Smart receipts & warranty locker</h1>
          <p className="lead mt-4 opacity-90">Forward receipts. We auto‑organize, track <strong>return windows</strong>, keep <strong>warranties</strong>, and prep <strong>tax exports</strong>. Your proof of purchase, always handy.</p>
          <div className="mt-8 flex items-center justify-center gap-3">
            <a href="#waitlist" className="btn">Join the Early Access</a>
            <a href="#how" className="btn-ghost">How it works</a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

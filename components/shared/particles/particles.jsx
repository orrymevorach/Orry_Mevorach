import React from 'react';
import Particles, { ParticlesProvider } from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';
import { colors } from 'utils/constants';
import styles from './particles.module.scss';

// Registers the tsParticles "slim" feature set (circles, movement, collisions,
// size and opacity) once for the whole app. ParticlesProvider requires this
// function to be the same on every render, so it is defined outside the component.
const loadParticlePlugins = async engine => {
  await loadSlim(engine);
};

// Pink and blue circles of random size and opacity that drift slowly across the
// page background and bounce off each other and the edges of the screen.
const particleOptions = {
  particles: {
    collisions: {
      enable: true,
    },
    move: {
      direction: 'none',
      enable: true,
      outModes: {
        default: 'bounce',
      },
      random: false,
      speed: 1,
      straight: false,
    },
    shape: {
      type: 'circle',
    },
    number: {
      value: 100,
    },
    paint: {
      color: {
        value: [colors.pink, colors.blue],
      },
    },
    opacity: {
      value: {
        min: 0.3,
        max: 0.5,
      },
    },
    size: {
      value: {
        min: 0.3,
        max: 5,
      },
    },
  },
  detectRetina: true,
};

// The provider renders the particles only after the plugins have loaded in the
// browser, so nothing is drawn during server rendering.
export default function ParticlesContainer() {
  return (
    <ParticlesProvider init={loadParticlePlugins}>
      <Particles
        id="tsparticles"
        className={styles['full-page']}
        options={particleOptions}
      />
    </ParticlesProvider>
  );
}

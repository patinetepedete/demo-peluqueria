import { createElement } from 'react';

const motionOnlyProps = new Set([
  'variants',
  'initial',
  'animate',
  'whileInView',
  'viewport',
  'transition',
  'whileHover',
  'exit',
  'layout'
]);

function createMotionTag(tag) {
  return function MotionTag({ children, ...props }) {
    const cleanProps = {};

    for (const [key, value] of Object.entries(props)) {
      if (!motionOnlyProps.has(key)) {
        cleanProps[key] = value;
      }
    }

    const className = cleanProps.className ? `${cleanProps.className} reveal-soft` : 'reveal-soft';
    return createElement(tag, { ...cleanProps, className }, children);
  };
}

export const motion = new Proxy(
  {},
  {
    get: (_target, tag) => createMotionTag(tag)
  }
);

export const viewportOnce = { once: true, amount: 0.22, margin: '0px 0px -80px 0px' };

export const fadeUp = {};
export const fadeIn = {};
export const stagger = {};

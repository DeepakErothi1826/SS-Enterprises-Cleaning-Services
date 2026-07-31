import { useRef } from 'react';
import { useInView } from 'framer-motion';

export default function useScrollReveal(options = {}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px', ...options });
  return [ref, isInView];
}

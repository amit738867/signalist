"use client";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

const getRouteIndex = (path: string) => {
  if (path === '/dashboard') return -1;
  if (path === '/') return 0;
  if (path === '/watchlist') return 1;
  return 0; // Default or stock details
};

let previousPathname = '/';

export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const currentIndex = getRouteIndex(pathname);
  const previousIndex = getRouteIndex(previousPathname);

  useEffect(() => {
    previousPathname = pathname;
  }, [pathname]);

  // Determine direction based on route hierarchy
  // If moving toward a higher index (right), enter from right (100)
  // If moving toward a lower index (left), enter from left (-100)
  const initialX = currentIndex > previousIndex ? 100 : currentIndex < previousIndex ? -100 : 0;

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0, x: initialX, scale: 0.98 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: -initialX, scale: 0.98 }}
      transition={{ 
        duration: 1.3, 
        ease: [0.22, 1, 0.36, 1] 
      }}
      className="w-full h-full will-change-transform"
    >
      {children}
    </motion.div>
  );
}

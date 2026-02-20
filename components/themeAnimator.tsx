// useThemeTransitionAnimation.ts
import { useCallback } from 'react';

export type AnimationVariant =
    | 'circle'
    | 'circle-blur'
    | 'gif'
    | 'polygon';

export const useThemeTransitionAnimation = () => {

    const startAnimationAndTransition = useCallback((
        updateThemeFn: () => void,
        currentTheme: 'light' | 'dark',
        variant: AnimationVariant = 'circle',
        clickX?: number,
        clickY?: number,
        url?: string,
    ) => {
        const styleId = `theme-transition-${Date.now()}`;
        const style = document.createElement('style');
        style.id = styleId;

        let css = '';

        let cx = '50';
        let cy = '50';
        let transformOrigin = 'center';

        if (clickX !== undefined && clickY !== undefined) {
            const viewportWidth = window.innerWidth;
            const viewportHeight = window.innerHeight;

            const cx_perc = (clickX / viewportWidth) * 100;
            const cy_perc = (clickY / viewportHeight) * 100;

            cx = cx_perc.toFixed(2);
            cy = cy_perc.toFixed(2);
            transformOrigin = `${cx_perc.toFixed(2)}% ${cy_perc.toFixed(2)}%`;
        }

        if (variant === 'circle') {
            css = `
        @supports (view-transition-name: root) {
          ::view-transition-old(root) { 
            animation: none;
          }
          ::view-transition-new(root) {
            animation: circle-expand 0.4s ease-out;
            transform-origin: ${transformOrigin}; 
          }
          @keyframes circle-expand {
            from {
              clip-path: circle(0% at ${cx}% ${cy}%); 
            }
            to {
              clip-path: circle(150% at ${cx}% ${cy}%);
            }
          }
        }
      `;
        } else if (variant === 'circle-blur') {
            css = `
        @supports (view-transition-name: root) {
          ::view-transition-old(root) { 
            animation: none;
          }
          ::view-transition-new(root) {
            animation: circle-blur-expand 0.5s ease-out;
            transform-origin: ${transformOrigin}; 
            filter: blur(0);
          }
          @keyframes circle-blur-expand {
            from {
              clip-path: circle(0% at ${cx}% ${cy}%); 
              filter: blur(4px);
            }
            to {
              clip-path: circle(150% at ${cx}% ${cy}%);
              filter: blur(0);
            }
          }
        }
      `;
        } else if (variant === 'gif' && url) {
            css = `
    @supports (view-transition-name: root) {
      ::view-transition-old(root) {
        animation: none; 
        opacity: 1; 
      }
      ::view-transition-new(root) {
        mask-size: 300%; 
        animation: gif-reveal 2.5s cubic-bezier(0.4, 0, 0.2, 1);
        mask-image: url('${url}');
        mask-repeat: no-repeat;
        mask-position: center;
      }
      @keyframes gif-reveal {
        0% {
          mask-size: 0%;
        }
        20% {
          mask-size: 35%;
        }
        60% {
          mask-size: 35%;
        }
        100% {
          mask-size: 300%;
        }
      }
    }
  `;
        } else if (variant === 'polygon') {
            css = `
        @supports (view-transition-name: root) {
          ::view-transition-old(root) {
            animation: none;
          }
          ::view-transition-new(root) {
            animation: ${currentTheme === 'light' ? 'wipe-in-dark' : 'wipe-in-light'} 0.4s ease-out;
          }
          @keyframes wipe-in-dark {
            from {
              clip-path: polygon(0 0, 0 0, 0 100%, 0 100%);
            }
            to {
              clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%);
            }
          }
          @keyframes wipe-in-light {
            from {
              clip-path: polygon(100% 0, 100% 0, 100% 100%, 100% 100%);
            }
            to {
              clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%);
            }
          }
        }
      `;
        }

        if (css) {
            style.textContent = css;
            document.head.appendChild(style);

            setTimeout(() => {
                const styleEl = document.getElementById(styleId);
                if (styleEl) {
                    styleEl.remove();
                }
            }, 3000);
        }

        if ('startViewTransition' in document) {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            (document as any).startViewTransition(updateThemeFn);
        } else {
            updateThemeFn();
        }
    }, []);

    return { startAnimationAndTransition };
};

"use client";

import { useEffect, useRef } from "react";

export default function WebGLShader() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas?.getContext("webgl", { antialias: false, alpha: false });

    if (!canvas || !gl) {
      console.warn("WebGL is unavailable; showing the static hero background.");
      return;
    }

    const vertexSource = `
      attribute vec2 position;
      void main() {
        gl_Position = vec4(position, 0.0, 1.0);
      }
    `;

    const fragmentSource = `
      precision highp float;
      uniform vec2 resolution;
      uniform float time;

      void main() {
        vec2 p = (gl_FragCoord.xy * 2.0 - resolution) / min(resolution.x, resolution.y);
        float distortion = length(p) * 0.045;
        float wave = sin((p.x + time * 0.12) * 1.15) * 0.48;

        float red = 0.035 / abs(p.y + sin((p.x * (1.0 + distortion) + time * 0.12) * 1.15) * 0.48);
        float green = 0.035 / abs(p.y + wave);
        float blue = 0.035 / abs(p.y + sin((p.x * (1.0 - distortion) + time * 0.12) * 1.15) * 0.48);
        vec3 color = vec3(red, green, blue);

        gl_FragColor = vec4(color, 1.0);
      }
    `;

    const compileShader = (type, source) => {
      const shader = gl.createShader(type);
      if (!shader) throw new Error("Could not create a WebGL shader.");

      gl.shaderSource(shader, source);
      gl.compileShader(shader);

      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        const message = gl.getShaderInfoLog(shader);
        gl.deleteShader(shader);
        throw new Error(`Could not compile the hero background shader: ${message}`);
      }

      return shader;
    };

    let vertexShader;
    let fragmentShader;
    let program;
    let buffer;
    let animationId;
    let startTime = 0;
    let frameTime = 0;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    try {
      vertexShader = compileShader(gl.VERTEX_SHADER, vertexSource);
      fragmentShader = compileShader(gl.FRAGMENT_SHADER, fragmentSource);
      program = gl.createProgram();
      if (!program) throw new Error("Could not create the hero background program.");

      gl.attachShader(program, vertexShader);
      gl.attachShader(program, fragmentShader);
      gl.linkProgram(program);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);

      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        throw new Error(`Could not link the hero background shader: ${gl.getProgramInfoLog(program)}`);
      }

      buffer = gl.createBuffer();
      if (!buffer) throw new Error("Could not create the hero background geometry.");

      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
        gl.STATIC_DRAW,
      );
      gl.useProgram(program);

      const position = gl.getAttribLocation(program, "position");
      gl.enableVertexAttribArray(position);
      gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

      const resolution = gl.getUniformLocation(program, "resolution");
      const time = gl.getUniformLocation(program, "time");

      const draw = (timestamp = performance.now()) => {
        const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
        const width = Math.max(1, Math.floor(canvas.clientWidth * pixelRatio));
        const height = Math.max(1, Math.floor(canvas.clientHeight * pixelRatio));

        if (canvas.width !== width || canvas.height !== height) {
          canvas.width = width;
          canvas.height = height;
          gl.viewport(0, 0, width, height);
        }

        if (!startTime) startTime = timestamp;
        frameTime = (timestamp - startTime) / 1000;
        gl.uniform2f(resolution, width, height);
        gl.uniform1f(time, reducedMotion.matches ? 0 : frameTime);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      };

      const animate = (timestamp) => {
        draw(timestamp);
        if (!reducedMotion.matches) {
          animationId = window.requestAnimationFrame(animate);
        }
      };

      const handleMotionChange = () => {
        window.cancelAnimationFrame(animationId);
        draw();
        if (!reducedMotion.matches) {
          startTime = performance.now() - frameTime * 1000;
          animationId = window.requestAnimationFrame(animate);
        }
      };
      const handleResize = () => draw();

      draw();
      if (!reducedMotion.matches) {
        animationId = window.requestAnimationFrame(animate);
      }
      reducedMotion.addEventListener("change", handleMotionChange);
      window.addEventListener("resize", handleResize);

      return () => {
        window.cancelAnimationFrame(animationId);
        reducedMotion.removeEventListener("change", handleMotionChange);
        window.removeEventListener("resize", handleResize);
        if (buffer) gl.deleteBuffer(buffer);
        if (program) gl.deleteProgram(program);
      };
    } catch (error) {
      console.error("The animated hero background could not be initialized.", error);
      if (vertexShader) gl.deleteShader(vertexShader);
      if (fragmentShader) gl.deleteShader(fragmentShader);
      if (buffer) gl.deleteBuffer(buffer);
      if (program) gl.deleteProgram(program);
    }
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 block h-full w-full opacity-[0.88]"
      aria-hidden="true"
    />
  );
}

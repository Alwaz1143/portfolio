"use client";
import { useEffect, useRef } from "react";

const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p,0.,1.); }`;

const FRAG = `
precision highp float;
uniform vec2 res;
uniform float time, gulp;
uniform vec2 tilt;
uniform vec3 core, edge;

float hash(vec3 p){ return fract(sin(dot(p, vec3(127.1,311.7,74.7))) * 43758.5453); }
float noise(vec3 p){
  vec3 i = floor(p), f = fract(p);
  f = f*f*(3.-2.*f);
  return mix(
    mix(mix(hash(i), hash(i+vec3(1,0,0)), f.x),
        mix(hash(i+vec3(0,1,0)), hash(i+vec3(1,1,0)), f.x), f.y),
    mix(mix(hash(i+vec3(0,0,1)), hash(i+vec3(1,0,1)), f.x),
        mix(hash(i+vec3(0,1,1)), hash(i+vec3(1,1,1)), f.x), f.y), f.z);
}

void main(){
  vec2 uv = (2.*gl_FragCoord.xy - res) / min(res.x, res.y);
  vec3 pos = 16. * vec3(
    sin(tilt.x) * cos(tilt.y),
    sin(tilt.y),
    -cos(tilt.x) * cos(tilt.y)
  );
  vec3 fwd = normalize(-pos);
  vec3 right = normalize(cross(vec3(0,1,0), fwd));
  vec3 up = cross(fwd, right);
  vec3 vel = normalize(fwd*1.8 + right*uv.x + up*uv.y);

  vec3 h = cross(pos, vel);
  float h2 = dot(h, h);
  vec3 color = vec3(0.);
  float trans = 1.;
  float horizon = 0.;

  for (int i = 0; i < 180; i++) {
    float r = length(pos);
    if (r < 1.) { horizon = 1.; break; }
    if (r > 30.) break;
    float dt = clamp(r*0.08, 0.04, 1.);
    vel += -1.5 * h2 * pos / pow(r, 5.) * dt;   // gravity bends the ray
    vec3 prev = pos;
    pos += vel * dt;

    if (prev.y * pos.y < 0.) {                  // ray crossed the disk
      vec3 hit = mix(prev, pos, prev.y / (prev.y - pos.y));
      float rad = length(hit.xz) * (1. + gulp);
      if (rad > 2.2 && rad < 8.) {
        float a = atan(hit.z, hit.x) + time * 5. / pow(rad, 1.5);
        vec3 q = vec3(cos(a)*2., sin(a)*2., rad*1.8);
        float smoke = noise(q)*0.65 + noise(q*2.7)*0.35;
        float band = smoothstep(2.2, 2.8, rad) * (1. - smoothstep(4.5, 8., rad));
        vec3 orbit = vec3(hit.z, 0., -hit.x) / length(hit.xz);
        float beam = pow(1. + 0.4*dot(orbit, -normalize(vel)), 3.);
        vec3 tint = mix(core, edge, sqrt((rad-2.2)/5.8));
        float alpha = band * smoothstep(0.15, 0.85, smoke);
        color += trans * tint * alpha * beam * 9. / (rad*rad) * 2.;
        trans *= 1. - alpha*0.75;
      }
    }
  }
  vec3 light = 1. - exp(-color);
  float brightness = max(light.r, max(light.g, light.b));
  float alpha = max(horizon, smoothstep(0.008, 0.14, brightness) * 0.92);
  gl_FragColor = vec4(light, alpha);
}`;

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);

export default function BlackHole({
  coreColor = "#fff1d6",
  edgeColor = "#c2410c",
  speed = 1,
  dpr = 1.25,
  paused = false,
  className = undefined,
  style = undefined,
  children = undefined,
}) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const props = useRef({});

  useEffect(() => {
    props.current = { coreColor, edgeColor, speed, dpr };
  }, [coreColor, edgeColor, speed, dpr]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: false, antialias: false, powerPreference: "low-power" });
    if (!gl) return;

    const program = gl.createProgram();
    const shaders = [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]].map(([type, src]) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        console.error(gl.getShaderInfoLog(s));
        gl.deleteShader(s);
        return null;
      }
      gl.attachShader(program, s);
      return s;
    });
    if (shaders.some((shader) => !shader)) {
      shaders.forEach((shader) => shader && gl.deleteShader(shader));
      gl.deleteProgram(program);
      return;
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error(gl.getProgramInfoLog(program));
      shaders.forEach((shader) => gl.deleteShader(shader));
      gl.deleteProgram(program);
      return;
    }
    gl.useProgram(program);
    gl.clearColor(0, 0, 0, 0);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const p = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(p);
    gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
    const u = (name) => gl.getUniformLocation(program, name);
    const loc = { res: u("res"), time: u("time"), tilt: u("tilt"), gulp: u("gulp"), core: u("core"), edge: u("edge") };

    let tiltX = 0, targetX = 0, tiltY = 0.18, targetY = 0.18;
    let gulp = 0, time = 0, last = performance.now(), frame;
    let still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const move = (e) => {
      const box = wrap.getBoundingClientRect();
      if (still || box.width <= 0 || box.height <= 0) return;
      const inside = e.clientX >= box.left && e.clientX <= box.right && e.clientY >= box.top && e.clientY <= box.bottom;
      if (!inside) {
        targetX = 0;
        targetY = 0.18;
        return;
      }
      targetX = ((e.clientX - box.left) / box.width - 0.5) * 0.3;
      targetY = 0.18 + ((e.clientY - box.top) / box.height - 0.5) * 0.28;
    };
    const leave = () => { targetX = 0; targetY = 0.18; };
    const click = () => { if (!still) gulp = 0.45; };
    window.addEventListener("pointermove", move, { passive: true });
    wrap.addEventListener("pointerleave", leave);
    wrap.addEventListener("pointerdown", click);

    const draw = (now) => {
      const { coreColor, edgeColor, speed, dpr } = props.current;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!still && !paused) time += dt * speed;
      if (!still && !paused) {
        const ease = 1 - Math.exp(-dt * 3.5);
        tiltX += (targetX - tiltX) * ease;
        tiltY += (targetY - tiltY) * ease;
      }
      if (!still && !paused) gulp *= 0.94;

      const ratio = Math.min(window.devicePixelRatio || 1, dpr);
      const w = Math.round(canvas.clientWidth * ratio);
      const h = Math.round(canvas.clientHeight * ratio);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      gl.uniform2f(loc.res, w, h);
      gl.uniform1f(loc.time, time);
      gl.uniform2f(loc.tilt, tiltX, tiltY);
      gl.uniform1f(loc.gulp, gulp);
      gl.uniform3fv(loc.core, rgb(coreColor));
      gl.uniform3fv(loc.edge, rgb(edgeColor));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!still && !paused) frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      wrap.removeEventListener("pointerleave", leave);
      wrap.removeEventListener("pointerdown", click);
      shaders.forEach((s) => gl.deleteShader(s));
      gl.deleteProgram(program);
      gl.deleteBuffer(buffer);
    };
  }, [paused]);

  return (
    <div
      ref={wrapRef}
      className={className}
      style={{ position: "relative", width: "100%", height: "100%", background: "transparent", overflow: "hidden", ...style }}
    >
      <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
      <div style={{ position: "relative", height: "100%" }}>{children}</div>
    </div>
  );
}

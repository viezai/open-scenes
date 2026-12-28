import type { Pen } from "../core/ink.ts";

const vertex = `#version 300 es
out vec2 uv;
void main(){
  vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));
  uv=vec2(p.x,1.-p.y);
  gl_Position=vec4(2.*p-1.,0.,1.);
}`;

const fragment = `#version 300 es
precision highp float;
in vec2 uv;
uniform sampler2D plate;
uniform float strength;
uniform float spacing;
out vec4 result;
void main(){
  vec3 rgb=texture(plate,uv).rgb;
  float value=dot(rgb,vec3(.22,.68,.10));
  vec2 px=gl_FragCoord.xy;
  vec2 grid=mat2(.866,-.5,.5,.866)*px/spacing;
  float radius=length(fract(grid)-.5);
  float dotSize=clamp((1.-value)*.53,.03,.43);
  float dots=1.-smoothstep(dotSize-.075,dotSize+.075,radius);
  float grain=fract(52.982*fract(dot(px,vec2(.06711056,.00583715))))-.5;
  vec3 printed=mix(rgb,vec3(.06,.03,.12),dots*.38);
  printed+=grain*.069;
  result=vec4(mix(rgb,printed,strength),1.);
}`;

// The offscreen GPU surface is copied synchronously before its buffer can be discarded.
export function createPrint(width: number, height: number) {
  const layer = document.createElement("canvas");
  layer.width = width;
  layer.height = height;
  const gl = layer.getContext("webgl2", {
    antialias: false,
    alpha: false,
    depth: false,
  });
  if (!gl) return null;
  const program = gl.createProgram()!;
  for (const [kind, code] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(kind)!;
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS))
      throw Error(gl.getShaderInfoLog(shader) ?? "Shader compilation failed");
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS))
    throw Error(gl.getProgramInfoLog(program) ?? "Print shader link failed");
  gl.useProgram(program);
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  const strength = gl.getUniformLocation(program, "strength");
  const spacing = gl.getUniformLocation(program, "spacing");
  return {
    apply(c: Pen, amount: number, period: number) {
      if (gl.isContextLost()) return false;
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        c.canvas,
      );
      gl.uniform1f(strength, amount);
      gl.uniform1f(spacing, period);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      c.drawImage(layer, 0, 0);
      return true;
    },
    dispose() {
      gl.deleteTexture(texture);
      gl.deleteProgram(program);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}

// A lightweight print screen for machines running without WebGL.
export function fallback(c: Pen, amount: number, spacing: number) {
  const tile = document.createElement("canvas");
  tile.width = tile.height = Math.round(spacing * 1.414);
  const g = tile.getContext("2d")!;
  g.fillStyle = "#221435";
  for (const offset of [0.25, 0.75]) {
    g.beginPath();
    g.arc(
      tile.width * offset,
      tile.height * offset,
      spacing * 0.24,
      0,
      2 * Math.PI,
    );
    g.fill();
  }
  c.save();
  c.globalAlpha = 0.28 * amount;
  c.fillStyle = c.createPattern(tile, "repeat")!;
  c.fillRect(0, 0, c.canvas.width, c.canvas.height);
  c.restore();
}

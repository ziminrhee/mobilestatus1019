const fragmentShader = `
uniform float u_intensity;
uniform float u_time;

varying vec2 vUv;
varying float vDisplacement;

void main() {
    float distort = 2.0 * vDisplacement * u_intensity * sin(vUv.y * 10.0 + u_time);
    
    // 그라디언트 색상 정의
    vec3 color1 = vec3(0.69, 0.57, 0.95); // #B091F2
    vec3 color2 = vec3(0.49, 0.47, 0.95); // #7D79F2
    vec3 color3 = vec3(0.64, 0.71, 0.95); // #A2B6F2
    vec3 color4 = vec3(0.95, 0.78, 0.76); // #F2C6C2
    vec3 color5 = vec3(0.95, 0.63, 0.63); // #F2A0A0
    vec3 color6 = vec3(0.20, 0.27, 0.48); // #34467A
    
    // UV 좌표와 distortion을 기반으로 그라디언트 생성
    float gradientMix = vUv.y + distort * 0.3;
    
    vec3 color;
    if (gradientMix < 0.2) {
        color = mix(color6, color2, gradientMix * 5.0);
    } else if (gradientMix < 0.4) {
        color = mix(color2, color3, (gradientMix - 0.2) * 5.0);
    } else if (gradientMix < 0.6) {
        color = mix(color3, color1, (gradientMix - 0.4) * 5.0);
    } else if (gradientMix < 0.8) {
        color = mix(color1, color4, (gradientMix - 0.6) * 5.0);
    } else {
        color = mix(color4, color5, (gradientMix - 0.8) * 5.0);
    }
    
    // 약간의 변화를 위해 vUv.x도 사용
    float horizontalMix = vUv.x * 0.3;
    color = mix(color, color1, horizontalMix * u_intensity);
    
    gl_FragColor = vec4(color, 1.0);
}

`;

export default fragmentShader;


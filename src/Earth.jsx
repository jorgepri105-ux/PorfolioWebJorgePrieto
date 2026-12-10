import { useEffect, useRef } from "react";

// Orthographic projection: intersect each screen ray with the unit sphere,
// rotate the surface normal into geographic coordinates, then sample the atlas.
export default function Earth({ city }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const context = canvas.getContext("2d");
    if (!context) return;
    let active = true;
    let frame;
    const texture = new Image();
    texture.onload = () => {
      if (!active) return;
      const source = document.createElement("canvas");
      source.width = texture.width;
      source.height = texture.height;
      const sampler = source.getContext("2d");
      sampler.drawImage(texture,0,0);
      const pixels = sampler.getImageData(0,0,source.width,source.height).data;
      const size = canvas.width, radius = size * .465;
      const output = context.createImageData(size,size);
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const start = performance.now();
      function render(now) {
        const progress = city && !reduced ? Math.min(1,(now-start)/1350) : 1;
        const longitude = (-3.7 + 37*(city ? (1-progress)**2 : 1))*Math.PI/180;
        const latitude = (city ? 27+13.42*progress : 27)*Math.PI/180;
        const cos = Math.cos(latitude), sin = Math.sin(latitude);
        for (let y=0;y<size;y++) {
          const north=(size/2-y)/radius;
          for (let x=0;x<size;x++) {
            const east=(x-size/2)/radius;
            const depthSquared=1-east*east-north*north;
            if(depthSquared<0) continue;
            const front=Math.sqrt(depthSquared);
            const lat=Math.asin(Math.max(-1,Math.min(1,north*cos+front*sin)));
            const lon=longitude+Math.atan2(east,front*cos-north*sin);
            const tx=Math.floor((lon/(2*Math.PI)+1.5)%1*source.width);
            const ty=Math.min(source.height-1,Math.floor((.5-lat/Math.PI)*source.height));
            const input=(ty*source.width+tx)*4, dest=(y*size+x)*4;
            const light=.56+.44*Math.max(0,front*.82+north*.42-east*.32);
            for(let c=0;c<3;c++) output.data[dest+c]=pixels[input+c]*light;
            output.data[dest+3]=255;
          }
        }
        context.putImageData(output,0,0);
        canvas.style.opacity = "1";
        if(progress<1 && active) frame=requestAnimationFrame(render);
      }
      frame=requestAnimationFrame(render);
    };
    texture.src="/maps/earth.webp";
    return () => {active=false;cancelAnimationFrame(frame);};
  }, [city]);
  return <div className="atlas-earth" aria-hidden="true"><canvas ref={ref} width="240" height="240"/></div>;
}

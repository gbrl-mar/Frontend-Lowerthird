import { useEffect, useState } from "react";

import TemplateOne from "../components/TemplateOne";
import TemplateTwo from "../components/TemplateTwo";
import TemplateThree from "../components/TemplateThree";
import Marquee from "../components/Marquee";
import MarqueeGaming from "../components/MarqueeGaming";
import GamingFacecamFrame from "../components/facecam";

export default function Overlay() {
  const [data, setData] = useState(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch("http://localhost:3000/lowerthird");
        const json = await res.json();
        
        let activeData = null;

        if (Array.isArray(json) && json.length > 0) {
          activeData = json[0]; 
        } else if (json && json.id) {
          activeData = json;
        }

        if (activeData) {
          setData(activeData);
          setVisible(true);
        } else {
          setVisible(false);
          // Jeda disamakan dengan CSS: 0.5s (500ms)
          setTimeout(() => {
            setData(null);
          }, 500);
        }
      } catch (err) {
        console.error("Gagal mengambil data overlay:", err);
      }
    };

    load();

    const interval = setInterval(load, 1000);

    return () => clearInterval(interval);
  }, []);

  let Template = null;
  const currentTemplate = String(data?.template);

  if (currentTemplate === "1") Template = TemplateOne;
  if (currentTemplate === "2") Template = TemplateTwo;
  if (currentTemplate === "3") Template = TemplateThree;
  if (currentTemplate === "4") Template = Marquee;
  if (currentTemplate === "5") Template = MarqueeGaming;
  if (currentTemplate === "6") Template = GamingFacecamFrame;

  return (
    <div className="w-screen h-screen pointer-events-none overflow-hidden relative">
      {data && (
        <div className={`absolute inset-0 ${visible ? "animate-slideIn" : "animate-slideOut"}`}>
          {Template && <Template data={data} />}
        </div>
      )}
    </div>
  );
}
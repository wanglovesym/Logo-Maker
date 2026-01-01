import logo1 from "@assets/generated_images/minimalist_logo_for_beidouxing_environmental_materials_combining_a_star_and_leaf.png";
import logo2 from "@assets/generated_images/modern_geometric_star_logo_for_beidouxing_environmental_materials.png";
import logo3 from "@assets/generated_images/eco-friendly_circular_logo_for_beidouxing_with_star_and_leaves.png";
import logo4 from "@assets/generated_images/abstract_sustainable_energy_logo_for_beidouxing_materials.png";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

export default function Home() {
  const logos = [
    {
      src: logo1,
      title: "方案一：生机之星",
      desc: "将北斗星轮廓与绿叶形态自然融合，象征着环保新材料为行业指明绿色未来。"
    },
    {
      src: logo2,
      title: "方案二：科技矩阵",
      desc: "采用几何线条连接星簇，呈现出工业精密感与循环经济的现代逻辑。"
    },
    {
      src: logo3,
      title: "方案三：生态环抱",
      desc: "星形置于双叶构成的圆环中心，强调企业的社会责任与资源循环再利用。"
    },
    {
      src: logo4,
      title: "方案四：极简萌芽",
      desc: "通过星形顶点的延伸演变为嫩芽，寓意新材料在环保领域的蓬勃生命力。"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 py-16 px-6 font-sans">
      <div className="container mx-auto max-w-5xl">
        <header className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight"
          >
            北斗星环保 Logo 设计稿
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-slate-500 text-lg max-w-2xl mx-auto"
          >
            我们围绕“北斗星”的指引属性与“环保材料”的绿色属性，为您准备了四套不同风格的视觉方案。
          </motion.p>
        </header>
        
        <div className="grid md:grid-cols-2 gap-10">
          {logos.map((logo, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 + 0.3 }}
            >
              <Card className="overflow-hidden border-none shadow-xl bg-white hover:shadow-2xl transition-all duration-300 group">
                <CardContent className="p-10 flex flex-col items-center">
                  <div className="aspect-square w-full max-w-[240px] mb-8 flex items-center justify-center p-4 bg-slate-50 rounded-2xl group-hover:bg-white transition-colors duration-300">
                    <img 
                      src={logo.src} 
                      alt={logo.title} 
                      className="max-h-full max-w-full object-contain drop-shadow-md group-hover:scale-105 transition-transform duration-500" 
                    />
                  </div>
                  <div className="text-center">
                    <h3 className="font-bold text-2xl text-slate-900 mb-3">{logo.title}</h3>
                    <p className="text-slate-500 leading-relaxed text-sm">
                      {logo.desc}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <footer className="mt-20 text-center border-t border-slate-200 pt-10">
          <p className="text-slate-400 text-sm">江西北斗星环保新材料有限公司 · 品牌视觉探索</p>
        </footer>
      </div>
    </div>
  );
}

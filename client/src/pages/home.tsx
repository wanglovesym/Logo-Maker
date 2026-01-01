import logo1 from "@assets/generated_images/minimalist_logo_for_beidouxing_environmental_materials_combining_a_star_and_leaf.png";
import logo2 from "@assets/generated_images/modern_geometric_star_logo_for_beidouxing_environmental_materials.png";
import logo3 from "@assets/generated_images/eco-friendly_circular_logo_for_beidouxing_with_star_and_leaves.png";
import logo4 from "@assets/generated_images/abstract_sustainable_energy_logo_for_beidouxing_materials.png";
import logo5 from "@assets/generated_images/minimalist_geometric_logo_for_beidouxing_with_leaf_and_star_integration.png";
import logo6 from "@assets/generated_images/hexagonal_industrial_logo_for_beidouxing_materials.png";
import logo7 from "@assets/generated_images/infinite_loop_logo_for_beidouxing_sustainability.png";
import logo8 from "@assets/generated_images/letter_b_and_star_monogram_logo_for_beidouxing.png";
import logo9 from "@assets/generated_images/corrected_big_dipper_logo_with_seven_stars_and_leaf_integration.png";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

export default function Home() {
  const logos = [
    { src: logo1, title: "方案一：生机之星", desc: "星形与绿叶融合，象征环保指引。" },
    { src: logo2, title: "方案二：科技矩阵", desc: "几何线条连接星簇，体现现代工业逻辑。" },
    { src: logo3, title: "方案三：生态环抱", desc: "双叶合围星标，强调资源循环再利用。" },
    { src: logo4, title: "方案四：极简萌芽", desc: "星尖演化为嫩芽，寓意行业新力量。" },
    { src: logo5, title: "方案五：负空间设计", desc: "星形内部负空间构成叶片，极简而富有巧思。" },
    { src: logo6, title: "方案六：工业护盾", desc: "六边形构图内嵌北斗星点阵，展现稳重与专业。" },
    { src: logo7, title: "方案七：无限可持续", desc: "星迹与藤蔓构成无限符号，象征永续发展。" },
    { src: logo8, title: "方案八：品牌字标", desc: "以首字母'B'为核心，结合微星与绿叶的现代字体设计。" },
    { src: logo9, title: "方案九：北斗星辰（校正版）", desc: "严格遵循北斗七星（七颗星）构型设计，完美契合公司名称，寓意清晰，视觉大气。" }
  ];

  return (
    <div className="min-h-screen bg-slate-50 py-16 px-6 font-sans">
      <div className="container mx-auto max-w-6xl">
        <header className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight"
          >
            北斗星环保 Logo 设计全方案
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-slate-500 text-lg max-w-2xl mx-auto"
          >
            为您准备了共九套视觉方案。方案九已根据您的要求校正为北斗七星（七颗星）构型。
          </motion.p>
        </header>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {logos.map((logo, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 + 0.3 }}
            >
              <Card className={`overflow-hidden border-none shadow-lg bg-white hover:shadow-xl transition-all duration-300 group h-full ${index === 8 ? 'ring-2 ring-primary ring-offset-2' : ''}`}>
                <CardContent className="p-8 flex flex-col items-center h-full">
                  <div className="aspect-square w-full mb-6 flex items-center justify-center p-4 bg-slate-50 rounded-xl group-hover:bg-white transition-colors duration-300">
                    <img 
                      src={logo.src} 
                      alt={logo.title} 
                      className="max-h-full max-w-full object-contain drop-shadow-sm group-hover:scale-110 transition-transform duration-500" 
                    />
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <h3 className="font-bold text-lg text-slate-900">{logo.title}</h3>
                      {index === 8 && <span className="px-2 py-0.5 bg-primary/10 text-primary text-[10px] rounded-full font-bold">NEW</span>}
                    </div>
                    <p className="text-slate-500 text-xs leading-relaxed">
                      {logo.desc}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <footer className="mt-20 text-center border-t border-slate-200 pt-10">
          <p className="text-slate-400 text-sm">江西北斗星环保新材料有限公司 · 品牌视觉探索方案集</p>
        </footer>
      </div>
    </div>
  );
}

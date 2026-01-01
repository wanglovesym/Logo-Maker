import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Factory, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import logoImage from "@assets/generated_images/minimalist_logo_for_beidouxing_environmental_materials_combining_a_star_and_leaf.png";

export default function Home() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      {/* Navigation */}
      <nav className="border-b border-slate-100 bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3 font-bold text-xl text-primary tracking-tight">
            <img 
              src={logoImage} 
              alt="北斗星环保 Logo" 
              className="w-10 h-10 object-contain"
            />
            <span className="text-slate-900">北斗星环保</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#about" className="hover:text-primary transition-colors">公司简介</a>
            <a href="#products" className="hover:text-primary transition-colors">主要产品</a>
            <a href="#culture" className="hover:text-primary transition-colors">企业文化</a>
            <a href="#contact" className="hover:text-primary transition-colors">联系我们</a>
          </div>
          <Button className="hidden md:flex bg-primary hover:bg-primary/90 text-white rounded-full px-6">
            联系合作
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-24 pb-32 overflow-hidden bg-slate-50">
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 max-w-2xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 ring-1 ring-inset ring-primary/20">
                  绿色建材 · 循环经济 · 科技创新
                </span>
                <h1 className="text-5xl md:text-6xl font-extrabold leading-tight text-slate-900 mb-6 tracking-tight">
                  江西北斗星<br/>
                  <span className="text-primary bg-clip-text text-transparent bg-gradient-to-r from-primary to-emerald-600">环保新材料</span>有限公司
                </h1>
                <p className="text-lg text-slate-600 mb-8 max-w-xl leading-relaxed">
                  致力环保新材料研发与生产，年产30万吨矿渣微粉与40万吨沥青混凝土矿粉。
                  德立身，信立业，共创绿色未来。
                </p>
                <div className="flex flex-wrap gap-4">
                  <Button size="lg" className="h-14 px-8 text-lg rounded-full shadow-lg shadow-primary/20 bg-primary hover:bg-primary/90">
                    了解更多 <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                  <Button size="lg" variant="outline" className="h-14 px-8 text-lg rounded-full border-2 hover:bg-slate-50 text-slate-700">
                    查看产品
                  </Button>
                </div>
              </motion.div>
            </div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex-1 flex justify-center md:justify-end"
            >
              <div className="relative w-80 h-80 md:w-96 md:h-96 bg-white rounded-3xl shadow-2xl flex items-center justify-center p-12 rotate-3 hover:rotate-0 transition-transform duration-500 ease-out border border-slate-100">
                <img 
                  src={logoImage} 
                  alt="北斗星环保 Logo" 
                  className="w-full h-full object-contain drop-shadow-xl"
                />
                <div className="absolute -z-10 inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-3xl blur-2xl transform translate-y-4 translate-x-4"></div>
              </div>
            </motion.div>
          </div>
        </div>
        
        {/* Abstract background elements */}
        <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-l from-emerald-50/50 to-transparent pointer-events-none -z-10" />
        <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-gradient-to-tr from-blue-50/50 to-transparent pointer-events-none -z-10 rounded-full blur-3xl" />
      </section>

      {/* Stats/Info Grid */}
      <section className="py-24 bg-white" id="about">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold mb-4 tracking-tight">专注环保新材料研发与生产</h2>
            <p className="text-slate-600">
              公司位于江西省高安市田南镇工业园，占地60亩，总投资8000万元。
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="group hover:-translate-y-1 transition-all duration-300 border-slate-100 shadow-lg hover:shadow-xl bg-slate-50/50">
              <CardContent className="p-8">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform text-primary">
                  <Factory className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-slate-900">先进生产线</h3>
                <p className="text-slate-600 leading-relaxed">
                  拥有两条先进自动化粉磨生产线，年产30万吨矿渣微粉及40万吨沥青混凝土矿粉。
                </p>
              </CardContent>
            </Card>
            
            <Card className="group hover:-translate-y-1 transition-all duration-300 border-slate-100 shadow-lg hover:shadow-xl bg-slate-50/50">
              <CardContent className="p-8">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform text-primary">
                  <MapPin className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-slate-900">优越地理位置</h3>
                <p className="text-slate-600 leading-relaxed">
                  座落于江西高安市田南镇工业园，交通便利，距南昌100公里，辐射周边主要城市。
                </p>
              </CardContent>
            </Card>
            
            <Card className="group hover:-translate-y-1 transition-all duration-300 border-slate-100 shadow-lg hover:shadow-xl bg-slate-50/50">
              <CardContent className="p-8">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform text-primary">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-slate-900">优质合作伙伴</h3>
                <p className="text-slate-600 leading-relaxed">
                  与新余钢铁、赣锋锂业、海螺水泥等知名企业建立长期稳定合作关系。
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      
      {/* Brand Identity Section */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-16">
             <div className="flex-1">
               <h2 className="text-3xl md:text-4xl font-bold mb-6">企业文化</h2>
               <div className="space-y-8">
                 <div>
                   <h3 className="text-xl font-semibold text-emerald-400 mb-2">德立身 信立业</h3>
                   <p className="text-slate-300 leading-relaxed">
                     公司本着“为客户创造价值，为员工创造机会，为社会和股东创造效益”的宗旨，团结创新，努力拼博，诚信服务。
                   </p>
                 </div>
                 <div className="grid grid-cols-2 gap-6">
                   <div className="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
                     <div className="text-3xl font-bold text-white mb-1">60亩</div>
                     <div className="text-sm text-slate-400">占地面积</div>
                   </div>
                   <div className="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
                     <div className="text-3xl font-bold text-white mb-1">8000万</div>
                     <div className="text-sm text-slate-400">总投资额</div>
                   </div>
                 </div>
               </div>
             </div>
             
             <div className="flex-1 flex justify-center">
               <div className="relative">
                  <div className="absolute inset-0 bg-emerald-500/20 blur-[100px] rounded-full"></div>
                  <img 
                    src={logoImage} 
                    alt="Logo Presentation" 
                    className="relative w-64 h-64 md:w-80 md:h-80 object-contain drop-shadow-[0_0_50px_rgba(255,255,255,0.1)]"
                  />
               </div>
             </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 py-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 font-bold text-xl text-primary mb-4">
                <img src={logoImage} alt="Logo" className="w-8 h-8 object-contain" />
                <span>北斗星环保</span>
              </div>
              <p className="text-slate-500 max-w-sm mb-6">
                专注于环保新材料的研发与生产，为建设绿色美好家园贡献力量。
              </p>
            </div>
            
            <div>
              <h4 className="font-bold text-slate-900 mb-4">联系方式</h4>
              <ul className="space-y-3 text-sm text-slate-600">
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-0.5 text-primary" />
                  <span>江西省高安市田南镇工业园</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-primary" />
                  <span>联系电话：(待补充)</span>
                </li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-slate-900 mb-4">快速链接</h4>
              <ul className="space-y-3 text-sm text-slate-600">
                <li><a href="#" className="hover:text-primary">关于我们</a></li>
                <li><a href="#" className="hover:text-primary">产品中心</a></li>
                <li><a href="#" className="hover:text-primary">新闻资讯</a></li>
                <li><a href="#" className="hover:text-primary">人才招聘</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-slate-100 pt-8 text-sm text-slate-500 flex flex-col md:flex-row justify-between items-center gap-4">
            <p>© 2024 江西北斗星环保新材料有限公司 All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-primary">隐私政策</a>
              <a href="#" className="hover:text-primary">使用条款</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ServiceCard } from "@/components/ServiceCard";
import { useServices } from "@/hooks/use-api";
import { Loader2 } from "lucide-react";

export default function Services() {
  const { data: services, isLoading } = useServices();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-32 pb-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-bold mb-6"
            >
              خدماتنا <span className="text-primary">الذكية</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-muted-foreground leading-relaxed"
            >
              نقدم باقة شاملة من الخدمات التقنية المتطورة التي تهدف إلى تبسيط عملياتك وزيادة كفاءتها باستخدام أحدث تقنيات الذكاء الاصطناعي.
            </motion.p>
          </div>

          {isLoading ? (
            <div className="flex justify-center items-center h-64">
              <Loader2 className="w-12 h-12 text-primary animate-spin" />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services?.map((service, idx) => (
                <ServiceCard
                  key={service.id}
                  index={idx}
                  title={service.title}
                  description={service.description}
                  iconName={service.icon}
                />
              ))}
            </div>
          )}

          {/* Additional Info Section */}
          <div className="mt-32 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center bg-card/30 rounded-3xl p-8 md:p-12 border border-white/5">
            <div>
              <h3 className="text-3xl font-bold mb-6">حلول مخصصة حسب الطلب</h3>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                هل لديك متطلبات خاصة؟ فريقنا الهندسي جاهز لبناء حلول مخصصة تناسب احتياجاتك الفريدة. نحن نستخدم أحدث الأطر البرمجية والنماذج اللغوية لضمان حصولك على أفضل النتائج.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 rounded-xl bg-background/50 border border-white/5">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">1</div>
                  <div>
                    <h4 className="font-bold">تحليل الاحتياجات</h4>
                    <p className="text-sm text-muted-foreground">دراسة شاملة لعملياتك الحالية</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-xl bg-background/50 border border-white/5">
                  <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center text-secondary font-bold">2</div>
                  <div>
                    <h4 className="font-bold">تطوير النموذج الأولي</h4>
                    <p className="text-sm text-muted-foreground">بناء واختبار الحلول المقترحة</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-xl bg-background/50 border border-white/5">
                  <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center text-accent font-bold">3</div>
                  <div>
                    <h4 className="font-bold">الإطلاق والتدريب</h4>
                    <p className="text-sm text-muted-foreground">تنفيذ النظام وتدريب فريقك عليه</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative h-full min-h-[400px] rounded-2xl overflow-hidden">
               {/* Digital transformation illustration */}
               <img 
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop" 
                alt="Data Analysis"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-primary/10 mix-blend-overlay" />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

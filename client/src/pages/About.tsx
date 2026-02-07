import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BadgeCheck, Target, Lightbulb, Users } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-32 pb-24">
        {/* Header */}
        <div className="container mx-auto px-4 md:px-6 mb-24">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h1 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-4xl md:text-7xl font-bold mb-8"
            >
              نحن نبني <span className="text-gradient">المستقبل</span>
            </motion.h1>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
              شركة Diause هي شركة رائدة متخصصة في حلول أتمتة الأعمال باستخدام الذكاء الاصطناعي. هدفنا هو تمكين المؤسسات من الوصول إلى أقصى إمكاناتها.
            </p>
          </div>
        </div>

        {/* Vision & Mission Cards */}
        <div className="container mx-auto px-4 md:px-6 mb-32">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-10 rounded-3xl bg-card border border-border relative overflow-hidden group"
            >
              <div className="absolute top-0 left-0 w-32 h-32 bg-primary/10 rounded-br-full blur-2xl group-hover:bg-primary/20 transition-all" />
              <Target className="w-12 h-12 text-primary mb-6" />
              <h2 className="text-3xl font-bold mb-4">رؤيتنا</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                أن نكون الشريك الأول والموثوق للشركات في المنطقة العربية في رحلتها نحو التحول الرقمي والتبني الكامل لتقنيات الذكاء الاصطناعي.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="p-10 rounded-3xl bg-card border border-border relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-bl-full blur-2xl group-hover:bg-secondary/20 transition-all" />
              <Lightbulb className="w-12 h-12 text-secondary mb-6" />
              <h2 className="text-3xl font-bold mb-4">رسالتنا</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                تطوير وتقديم حلول ذكية ومبتكرة تساهم في تحسين الكفاءة التشغيلية، تقليل التكاليف، وتعزيز قدرة الشركات على اتخاذ قرارات دقيقة مبنية على البيانات.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Stats Section */}
        <section className="py-20 bg-muted/20 border-y border-white/5 mb-24">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { label: "مشروع ناجح", value: "+50" },
                { label: "عميل سعيد", value: "+30" },
                { label: "خبير ومطور", value: "+15" },
                { label: "ساعة أتمتة", value: "+10k" },
              ].map((stat, i) => (
                <div key={i}>
                  <div className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.value}</div>
                  <div className="text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team / Culture */}
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="w-full md:w-1/2">
               {/* Corporate team meeting */}
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1000&auto=format&fit=crop" 
                alt="Our Team"
                className="rounded-2xl shadow-2xl border border-white/10 w-full"
              />
            </div>
            <div className="w-full md:w-1/2">
              <div className="flex items-center gap-3 mb-6">
                <Users className="text-primary w-6 h-6" />
                <span className="text-primary font-bold tracking-widest uppercase text-sm">ثقافتنا</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6">الابتكار في كل خطوة</h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                في Diause، نؤمن بأن التكنولوجيا وحدها لا تكفي. العنصر البشري هو الأساس. لذا، نحن نستثمر في عقول فريقنا لضمان تقديم حلول إبداعية تتجاوز التوقعات.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {["تعلم مستمر", "شفافية مطلقة", "عمل جماعي", "شغف بالتطوير"].map((val, i) => (
                  <div key={i} className="flex items-center gap-2 text-white font-medium">
                    <BadgeCheck className="text-secondary w-5 h-5" />
                    {val}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

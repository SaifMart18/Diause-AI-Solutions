import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2, Bot, Brain, Rocket } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ServiceCard } from "@/components/ServiceCard";
import { useServices } from "@/hooks/use-api";

export default function Home() {
  const { data: services, isLoading } = useServices();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
          {/* Background Effects */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px]" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[128px]" />
          </div>

          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6 border border-primary/20">
                  ✨ الجيل القادم من ذكاء الأعمال
                </span>
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight">
                  طوّر مستوى عملك مع <br />
                  <span className="text-gradient">الأتمتة الذكية</span>
                </h1>
                <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
                  نحول العمليات التقليدية إلى أنظمة ذكية تعمل تلقائياً. دع الذكاء الاصطناعي يتولى المهام الروتينية وركز أنت على النمو والابتكار.
                </p>
                
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Link href="/contact">
                    <Button size="lg" className="w-full sm:w-auto text-lg h-14 px-8 rounded-full bg-primary hover:bg-primary/90 text-background font-bold shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all hover:-translate-y-1">
                      ابدأ رحلة التحول
                      <ArrowLeft className="mr-2 h-5 w-5" />
                    </Button>
                  </Link>
                  <Link href="/services">
                    <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg h-14 px-8 rounded-full border-2 hover:bg-white/5 transition-all">
                      استكشف خدماتنا
                    </Button>
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
          
          {/* Abstract Hero Image/Graphic */}
          <div className="container mx-auto mt-20 px-4 md:px-6">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-primary/10 bg-background/50 backdrop-blur-sm aspect-video max-w-5xl mx-auto"
            >
              {/* Using Unsplash for a high-tech abstract background */}
              {/* Technology abstract network AI visualization */}
              <img 
                src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=2500&auto=format&fit=crop" 
                alt="AI Dashboard" 
                className="w-full h-full object-cover opacity-60 hover:opacity-80 transition-opacity duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
              
              {/* Overlay Content */}
              <div className="absolute bottom-8 right-8 left-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { icon: Bot, label: "أتمتة ذكية", value: "24/7" },
                    { icon: Rocket, label: "زيادة الإنتاجية", value: "+300%" },
                    { icon: Brain, label: "دقة التحليل", value: "99.9%" },
                  ].map((stat, i) => (
                    <div key={i} className="bg-background/60 backdrop-blur-md p-4 rounded-xl border border-white/10 flex items-center gap-4">
                      <div className="p-2 bg-primary/20 rounded-lg text-primary">
                        <stat.icon className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">{stat.label}</div>
                        <div className="text-xl font-bold text-white">{stat.value}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-24 bg-muted/30 border-y border-white/5">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">حلولنا المبتكرة</h2>
              <p className="text-lg text-muted-foreground">
                نقدم مجموعة متكاملة من حلول الذكاء الاصطناعي المصممة خصيصاً لتلبية احتياجات أعمالك المتنامية
              </p>
            </div>

            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-64 rounded-2xl bg-white/5 animate-pulse" />
                ))}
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
            
            <div className="mt-12 text-center">
              <Link href="/services">
                <Button variant="link" className="text-primary text-lg">
                  عرض جميع الخدمات <ArrowLeft className="mr-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Features / Why Us */}
        <section className="py-24 relative overflow-hidden">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl md:text-5xl font-bold mb-6">لماذا تختار Diause؟</h2>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  نحن لا نقدم مجرد برمجيات، بل نبني شراكات استراتيجية طويلة الأمد. فريقنا من الخبراء يكرس جهوده لفهم تحدياتك وتقديم حلول مخصصة تضمن لك التميز في السوق.
                </p>
                
                <ul className="space-y-4 mb-8">
                  {[
                    "فريق متخصص من خبراء الذكاء الاصطناعي",
                    "حلول مخصصة تناسب حجم وطبيعة عملك",
                    "دعم فني وتقني على مدار الساعة",
                    "أمان وخصوصية بيانات على أعلى مستوى"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <span className="text-lg">{item}</span>
                    </li>
                  ))}
                </ul>

                <Link href="/about">
                  <Button className="bg-secondary hover:bg-secondary/90 text-white rounded-full px-8 h-12">
                    اقرأ المزيد عنا
                  </Button>
                </Link>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 blur-3xl rounded-full" />
                {/* Modern office workspace technology meeting */}
                <img 
                  src="https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=1000&auto=format&fit=crop"
                  alt="Team working" 
                  className="relative rounded-2xl shadow-2xl border border-white/10 w-full object-cover aspect-4/3"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-background pointer-events-none" />
          <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">جاهز لنقل عملك للمستوى التالي؟</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
              دعنا نساعدك في استثمار قوة الذكاء الاصطناعي لتحقيق أهدافك التجارية.
            </p>
            <Link href="/contact">
              <Button size="lg" className="h-14 px-10 text-lg rounded-full bg-white text-background hover:bg-white/90 font-bold shadow-xl shadow-white/10">
                تواصل معنا اليوم
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

import { Bot, Mail, MapPin, Phone, Twitter, Linkedin, Facebook } from "lucide-react";
import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-muted/30 border-t border-border pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Bot className="w-6 h-6 text-primary" />
              <span className="text-2xl font-bold font-display text-white">
                Diause<span className="text-primary">.ai</span>
              </span>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              شريكك الاستراتيجي في رحلة التحول الرقمي. نقدم حلول الذكاء الاصطناعي المتقدمة لأتمتة أعمالك ورفع كفاءة مؤسستك.
            </p>
            <div className="flex gap-4">
              {[Twitter, Linkedin, Facebook].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6">روابط سريعة</h3>
            <ul className="space-y-3">
              {[
                { href: "/", label: "الرئيسية" },
                { href: "/about", label: "من نحن" },
                { href: "/services", label: "خدماتنا" },
                { href: "/contact", label: "تواصل معنا" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <div className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                      {link.label}
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6">خدماتنا</h3>
            <ul className="space-y-3">
              <li className="text-muted-foreground">أتمتة سير العمل</li>
              <li className="text-muted-foreground">تحليل البيانات الذكي</li>
              <li className="text-muted-foreground">روبوتات المحادثة</li>
              <li className="text-muted-foreground">حلول الذكاء الاصطناعي</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6">معلومات التواصل</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-muted-foreground">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <span>المملكة العربية السعودية، الرياض</span>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span>info@diause.ai</span>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span>+966 50 000 0000</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 text-center text-muted-foreground text-sm">
          <p>© {new Date().getFullYear()} Diause. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
}

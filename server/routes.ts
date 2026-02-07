import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  // Contact Form
  app.post(api.contact.submit.path, async (req, res) => {
    try {
      const input = api.contact.submit.input.parse(req.body);
      const inquiry = await storage.createContactInquiry(input);
      res.status(201).json(inquiry);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // Services List
  app.get(api.services.list.path, async (req, res) => {
    const services = await storage.getServices();
    res.json(services);
  });

  // Seed Data (Basic implementation for first run)
  seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existingServices = await storage.getServices();
  if (existingServices.length === 0) {
    console.log("Seeding database with initial services...");
    const initialServices = [
      {
        title: "أتمتة سير العمل",
        description: "نقوم بتبسيط عملياتك التجارية المعقدة وتحويلها إلى سير عمل آلي سلس لزيادة الإنتاجية وتقليل الأخطاء.",
        icon: "Workflow"
      },
      {
        title: "روبوتات المحادثة الذكية",
        description: "تطوير شات بوت ذكي يعمل على مدار الساعة لخدمة عملائك والرد على استفساراتهم بدقة وسرعة.",
        icon: "Bot"
      },
      {
        title: "تحليل البيانات",
        description: "استخدام الذكاء الاصطناعي لتحليل بيانات شركتك وتقديم رؤى قيمة تساعدك في اتخاذ قرارات استراتيجية مدروسة.",
        icon: "BarChart"
      },
      {
        title: "حلول الذكاء الاصطناعي المخصصة",
        description: "نبتكر حلولاً برمجية مخصصة تناسب احتياجات عملك الفريدة باستخدام أحدث تقنيات الذكاء الاصطناعي.",
        icon: "Cpu"
      }
    ];

    for (const service of initialServices) {
      await storage.createService(service);
    }
    console.log("Database seeding completed.");
  }
}

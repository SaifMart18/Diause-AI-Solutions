import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type InsertContactInquiry } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";

// GET /api/services
export function useServices() {
  return useQuery({
    queryKey: [api.services.list.path],
    queryFn: async () => {
      const res = await fetch(api.services.list.path);
      if (!res.ok) throw new Error("Failed to fetch services");
      return api.services.list.responses[200].parse(await res.json());
    },
  });
}

// POST /api/contact
export function useContactForm() {
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: InsertContactInquiry) => {
      const validated = api.contact.submit.input.parse(data);
      const res = await fetch(api.contact.submit.path, {
        method: api.contact.submit.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
      });

      if (!res.ok) {
        if (res.status === 400) {
          const error = api.contact.submit.responses[400].parse(await res.json());
          throw new Error(error.message || "Validation failed");
        }
        throw new Error("Failed to send message");
      }
      
      return api.contact.submit.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      toast({
        title: "تم الإرسال بنجاح!",
        description: "شكراً لتواصلك معنا. سنرد عليك في أقرب وقت.",
        variant: "default",
      });
    },
    onError: (error) => {
      toast({
        title: "حدث خطأ",
        description: error.message || "لم نتمكن من إرسال رسالتك. يرجى المحاولة لاحقاً.",
        variant: "destructive",
      });
    },
  });
}

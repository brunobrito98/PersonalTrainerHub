import {
  type Service,
  type InsertService,
  type DigitalProduct,
  type InsertDigitalProduct,
  type Testimonial,
  type InsertTestimonial,
  type ContactSubmission,
  type InsertContactSubmission,
  type AdminSetting,
  type InsertAdminSetting,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Services
  getAllServices(): Promise<Service[]>;
  getService(id: string): Promise<Service | undefined>;
  createService(service: InsertService): Promise<Service>;
  updateService(id: string, service: Partial<InsertService>): Promise<Service | undefined>;
  deleteService(id: string): Promise<boolean>;
  
  // Digital Products
  getAllProducts(): Promise<DigitalProduct[]>;
  getProduct(id: string): Promise<DigitalProduct | undefined>;
  createProduct(product: InsertDigitalProduct): Promise<DigitalProduct>;
  updateProduct(id: string, product: Partial<InsertDigitalProduct>): Promise<DigitalProduct | undefined>;
  deleteProduct(id: string): Promise<boolean>;
  
  // Testimonials
  getAllTestimonials(): Promise<Testimonial[]>;
  getTestimonial(id: string): Promise<Testimonial | undefined>;
  createTestimonial(testimonial: InsertTestimonial): Promise<Testimonial>;
  updateTestimonial(id: string, testimonial: Partial<InsertTestimonial>): Promise<Testimonial | undefined>;
  deleteTestimonial(id: string): Promise<boolean>;
  
  // Contact Submissions
  getAllContactSubmissions(): Promise<ContactSubmission[]>;
  createContactSubmission(submission: InsertContactSubmission): Promise<ContactSubmission>;
  
  // Admin Settings
  getSetting(key: string): Promise<AdminSetting | undefined>;
  setSetting(key: string, value: string): Promise<AdminSetting>;
  getAllSettings(): Promise<AdminSetting[]>;
}

export class MemStorage implements IStorage {
  private services: Map<string, Service>;
  private products: Map<string, DigitalProduct>;
  private testimonials: Map<string, Testimonial>;
  private contactSubmissions: Map<string, ContactSubmission>;
  private adminSettings: Map<string, AdminSetting>;

  constructor() {
    this.services = new Map();
    this.products = new Map();
    this.testimonials = new Map();
    this.contactSubmissions = new Map();
    this.adminSettings = new Map();
    
    // Initialize with some default data
    this.initializeDefaultData();
  }

  private initializeDefaultData() {
    // Default services
    const service1: Service = {
      id: randomUUID(),
      title: "Personal Training",
      description: "Treinos personalizados com acompanhamento individual e ajustes constantes para máximos resultados.",
      price: "350.00",
      duration: "1 mês",
      features: ["Treino personalizado", "Acompanhamento individual", "Ajustes semanais", "Avaliação física"],
      imageUrl: null,
      isActive: true,
      createdAt: new Date(),
    };
    
    const service2: Service = {
      id: randomUUID(),
      title: "Consultoria Online",
      description: "Acompanhamento profissional à distância com planejamento completo e suporte diário via app.",
      price: "250.00",
      duration: "1 mês",
      features: ["Treino online", "Suporte diário", "Vídeo-chamadas semanais", "App exclusivo"],
      imageUrl: null,
      isActive: true,
      createdAt: new Date(),
    };
    
    const service3: Service = {
      id: randomUUID(),
      title: "Plano Nutricional",
      description: "Planejamento alimentar personalizado com receitas, listas de compras e ajustes semanais.",
      price: "200.00",
      duration: "1 mês",
      features: ["Cardápio personalizado", "Receitas exclusivas", "Lista de compras", "Ajustes semanais"],
      imageUrl: null,
      isActive: true,
      createdAt: new Date(),
    };
    
    const service4: Service = {
      id: randomUUID(),
      title: "Treino em Grupo",
      description: "Aulas dinâmicas em grupo com energia contagiante, motivação extra e resultados incríveis.",
      price: "180.00",
      duration: "1 mês",
      features: ["Aulas em grupo", "Horários flexíveis", "Ambiente motivador", "Resultados comprovados"],
      imageUrl: null,
      isActive: true,
      createdAt: new Date(),
    };
    
    this.services.set(service1.id, service1);
    this.services.set(service2.id, service2);
    this.services.set(service3.id, service3);
    this.services.set(service4.id, service4);
    
    // Default products
    const product1: DigitalProduct = {
      id: randomUUID(),
      title: "Guia Completo de Treino",
      description: "Manual completo com mais de 100 exercícios, técnicas avançadas e programas de treino para todos os níveis.",
      price: "47.00",
      type: "ebook",
      coverImageUrl: null,
      hotmartUrl: "https://hotmart.com/example-ebook",
      features: ["100+ Exercícios", "Programas Completos", "Acesso Vitalício"],
      isActive: true,
      createdAt: new Date(),
    };
    
    const product2: DigitalProduct = {
      id: randomUUID(),
      title: "Curso Transformation 12 Semanas",
      description: "Programa completo de 12 semanas com vídeo-aulas, plano alimentar e suporte exclusivo.",
      price: "297.00",
      type: "course",
      coverImageUrl: null,
      hotmartUrl: "https://hotmart.com/example-course",
      features: ["60+ Vídeo-aulas", "Plano Nutricional", "Suporte Direto"],
      isActive: true,
      createdAt: new Date(),
    };
    
    const product3: DigitalProduct = {
      id: randomUUID(),
      title: "Plano Nutricional Completo",
      description: "Guia prático de nutrição com receitas saudáveis, listas de compras e estratégias de planejamento.",
      price: "37.00",
      type: "ebook",
      coverImageUrl: null,
      hotmartUrl: "https://hotmart.com/example-nutrition",
      features: ["50+ Receitas", "Listas de Compras", "Dicas de Preparo"],
      isActive: true,
      createdAt: new Date(),
    };
    
    this.products.set(product1.id, product1);
    this.products.set(product2.id, product2);
    this.products.set(product3.id, product3);
    
    // Default testimonials
    const testimonial1: Testimonial = {
      id: randomUUID(),
      clientName: "Maria Silva",
      clientAge: "32 anos",
      quote: "Nunca imaginei que conseguiria atingir meus objetivos. O acompanhamento profissional fez toda a diferença!",
      transformation: "15kg em 4 meses",
      imageUrl: null,
      isActive: true,
      createdAt: new Date(),
    };
    
    const testimonial2: Testimonial = {
      id: randomUUID(),
      clientName: "João Santos",
      clientAge: "45 anos",
      quote: "Mudou completamente minha vida. Mais energia, mais saúde e autoestima lá em cima!",
      transformation: "20kg em 6 meses",
      imageUrl: null,
      isActive: true,
      createdAt: new Date(),
    };
    
    this.testimonials.set(testimonial1.id, testimonial1);
    this.testimonials.set(testimonial2.id, testimonial2);
  }

  // Services
  async getAllServices(): Promise<Service[]> {
    return Array.from(this.services.values());
  }

  async getService(id: string): Promise<Service | undefined> {
    return this.services.get(id);
  }

  async createService(insertService: InsertService): Promise<Service> {
    const id = randomUUID();
    const service: Service = {
      ...insertService,
      id,
      createdAt: new Date(),
    };
    this.services.set(id, service);
    return service;
  }

  async updateService(id: string, updates: Partial<InsertService>): Promise<Service | undefined> {
    const service = this.services.get(id);
    if (!service) return undefined;
    
    const updated = { ...service, ...updates };
    this.services.set(id, updated);
    return updated;
  }

  async deleteService(id: string): Promise<boolean> {
    return this.services.delete(id);
  }

  // Digital Products
  async getAllProducts(): Promise<DigitalProduct[]> {
    return Array.from(this.products.values());
  }

  async getProduct(id: string): Promise<DigitalProduct | undefined> {
    return this.products.get(id);
  }

  async createProduct(insertProduct: InsertDigitalProduct): Promise<DigitalProduct> {
    const id = randomUUID();
    const product: DigitalProduct = {
      ...insertProduct,
      id,
      createdAt: new Date(),
    };
    this.products.set(id, product);
    return product;
  }

  async updateProduct(id: string, updates: Partial<InsertDigitalProduct>): Promise<DigitalProduct | undefined> {
    const product = this.products.get(id);
    if (!product) return undefined;
    
    const updated = { ...product, ...updates };
    this.products.set(id, updated);
    return updated;
  }

  async deleteProduct(id: string): Promise<boolean> {
    return this.products.delete(id);
  }

  // Testimonials
  async getAllTestimonials(): Promise<Testimonial[]> {
    return Array.from(this.testimonials.values());
  }

  async getTestimonial(id: string): Promise<Testimonial | undefined> {
    return this.testimonials.get(id);
  }

  async createTestimonial(insertTestimonial: InsertTestimonial): Promise<Testimonial> {
    const id = randomUUID();
    const testimonial: Testimonial = {
      ...insertTestimonial,
      id,
      createdAt: new Date(),
    };
    this.testimonials.set(id, testimonial);
    return testimonial;
  }

  async updateTestimonial(id: string, updates: Partial<InsertTestimonial>): Promise<Testimonial | undefined> {
    const testimonial = this.testimonials.get(id);
    if (!testimonial) return undefined;
    
    const updated = { ...testimonial, ...updates };
    this.testimonials.set(id, updated);
    return updated;
  }

  async deleteTestimonial(id: string): Promise<boolean> {
    return this.testimonials.delete(id);
  }

  // Contact Submissions
  async getAllContactSubmissions(): Promise<ContactSubmission[]> {
    return Array.from(this.contactSubmissions.values());
  }

  async createContactSubmission(insertSubmission: InsertContactSubmission): Promise<ContactSubmission> {
    const id = randomUUID();
    const submission: ContactSubmission = {
      ...insertSubmission,
      id,
      createdAt: new Date(),
    };
    this.contactSubmissions.set(id, submission);
    return submission;
  }

  // Admin Settings
  async getSetting(key: string): Promise<AdminSetting | undefined> {
    return this.adminSettings.get(key);
  }

  async setSetting(key: string, value: string): Promise<AdminSetting> {
    const existing = this.adminSettings.get(key);
    const setting: AdminSetting = {
      id: existing?.id || randomUUID(),
      key,
      value,
      updatedAt: new Date(),
    };
    this.adminSettings.set(key, setting);
    return setting;
  }

  async getAllSettings(): Promise<AdminSetting[]> {
    return Array.from(this.adminSettings.values());
  }
}

export const storage = new MemStorage();

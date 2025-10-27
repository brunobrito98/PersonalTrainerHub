import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  DollarSign,
  Users,
  Package,
  TrendingUp,
  Dumbbell,
} from "lucide-react";

const stats = [
  {
    title: "Receita Total",
    value: "R$ 48.500",
    change: "+12% este mês",
    icon: DollarSign,
    trend: "up",
  },
  {
    title: "Clientes Ativos",
    value: "87",
    change: "+5 novos esta semana",
    icon: Users,
    trend: "up",
  },
  {
    title: "Produtos Vendidos",
    value: "234",
    change: "+18% este mês",
    icon: Package,
    trend: "up",
  },
  {
    title: "Serviços Ativos",
    value: "4",
    change: "Todos em operação",
    icon: Dumbbell,
    trend: "stable",
  },
];

const recentActivity = [
  {
    title: "Nova venda - Guia Completo de Treino",
    time: "Há 2 horas",
    amount: "R$ 47,00",
  },
  {
    title: "Novo cliente - Personal Training",
    time: "Há 5 horas",
    amount: "R$ 350,00",
  },
  {
    title: "Renovação - Consultoria Online",
    time: "Há 1 dia",
    amount: "R$ 250,00",
  },
  {
    title: "Nova venda - Curso Transformation",
    time: "Há 1 dia",
    amount: "R$ 297,00",
  },
];

export function AdminDashboard() {
  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
        <p className="text-muted-foreground">
          Visão geral do seu negócio fitness
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} data-testid={`stat-card-${index}`}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <div className="bg-primary/10 p-2 rounded-lg">
                <stat.icon className="w-4 h-4 text-primary" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground mt-1">
                {stat.change}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              Receita Mensal
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-center justify-center text-muted-foreground">
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">
                  R$ 48.500
                </div>
                <div className="text-sm">Receita de Janeiro 2025</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Atividade Recente</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div
                  key={index}
                  className="flex items-start justify-between gap-4 pb-4 border-b border-border last:border-0 last:pb-0"
                  data-testid={`activity-item-${index}`}
                >
                  <div className="flex-1">
                    <div className="font-medium text-sm">{activity.title}</div>
                    <div className="text-xs text-muted-foreground mt-1">
                      {activity.time}
                    </div>
                  </div>
                  <div className="text-sm font-semibold text-primary">
                    {activity.amount}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Ações Rápidas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-sm text-muted-foreground">
            Use o menu lateral para gerenciar serviços, produtos e configurações.
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

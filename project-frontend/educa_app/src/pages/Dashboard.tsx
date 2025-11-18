import Layout from "@/components/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, CreditCard, UtensilsCrossed, MessageSquare, TrendingUp, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  const modules = [
    {
      title: "Materiais de Aula",
      description: "Acesse apostilas, slides e conteúdos das disciplinas",
      icon: BookOpen,
      color: "bg-gradient-primary",
      path: "/materiais",
    },
    {
      title: "Mensalidades",
      description: "Consulte e gerencie pagamentos escolares",
      icon: CreditCard,
      color: "bg-gradient-secondary",
      path: "/mensalidades",
    },
    {
      title: "Cardápios",
      description: "Veja o cardápio semanal da escola",
      icon: UtensilsCrossed,
      color: "bg-gradient-accent",
      path: "/cardapios",
    },
    {
      title: "Atendimento",
      description: "Comunicação entre pais, alunos e professores",
      icon: MessageSquare,
      color: "bg-primary",
      path: "/atendimento",
    },
  ];

  const stats = [
    { label: "Materiais Disponíveis", value: "24", icon: BookOpen },
    { label: "Mensagens Não Lidas", value: "3", icon: MessageSquare },
    { label: "Frequência", value: "95%", icon: TrendingUp },
  ];

  return (
    <Layout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Bem-vindo ao EduGest
          </h1>
          <p className="text-lg text-muted-foreground">
            Plataforma completa de gerenciamento escolar
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {stats.map((stat, index) => (
            <Card key={index} className="hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-3xl font-bold text-foreground mt-1">{stat.value}</p>
                  </div>
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <stat.icon className="w-6 h-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Modules */}
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-4">Módulos</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {modules.map((module, index) => (
              <Card
                key={index}
                className="cursor-pointer hover:shadow-lg transition-all hover:-translate-y-1 group"
                onClick={() => navigate(module.path)}
              >
                <CardHeader>
                  <div className={`w-12 h-12 ${module.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <module.icon className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-lg">{module.title}</CardTitle>
                  <CardDescription>{module.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;

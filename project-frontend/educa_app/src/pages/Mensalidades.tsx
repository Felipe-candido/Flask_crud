import Layout from "@/components/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CreditCard, CheckCircle2, Clock, XCircle, Download } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const Mensalidades = () => {
  const mensalidades = [
    {
      mes: "Março 2024",
      valor: "R$ 850,00",
      vencimento: "10/03/2024",
      status: "Pago",
      dataPagamento: "08/03/2024",
    },
    {
      mes: "Abril 2024",
      valor: "R$ 850,00",
      vencimento: "10/04/2024",
      status: "Pendente",
      dataPagamento: null,
    },
    {
      mes: "Maio 2024",
      valor: "R$ 850,00",
      vencimento: "10/05/2024",
      status: "Aguardando",
      dataPagamento: null,
    },
    {
      mes: "Fevereiro 2024",
      valor: "R$ 850,00",
      vencimento: "10/02/2024",
      status: "Pago",
      dataPagamento: "09/02/2024",
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Pago":
        return <CheckCircle2 className="w-5 h-5 text-secondary" />;
      case "Pendente":
        return <Clock className="w-5 h-5 text-accent" />;
      default:
        return <Clock className="w-5 h-5 text-muted-foreground" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Pago":
        return <Badge className="bg-secondary">{status}</Badge>;
      case "Pendente":
        return <Badge className="bg-accent">{status}</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-secondary rounded-xl flex items-center justify-center">
            <CreditCard className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Mensalidades</h1>
            <p className="text-muted-foreground">Consulte e gerencie seus pagamentos</p>
          </div>
        </div>

        {/* Resumo */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-gradient-secondary text-secondary-foreground">
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-sm opacity-90">Valor da Mensalidade</p>
                <p className="text-3xl font-bold mt-2">R$ 850,00</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Pagas em 2024</p>
                <p className="text-3xl font-bold text-secondary mt-2">2</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Pendentes</p>
                <p className="text-3xl font-bold text-accent mt-2">1</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Lista de Mensalidades */}
        <div className="grid gap-4">
          {mensalidades.map((mensalidade, index) => (
            <Card key={index} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    {getStatusIcon(mensalidade.status)}
                    <div>
                      <CardTitle className="text-xl">{mensalidade.mes}</CardTitle>
                      <CardDescription>
                        Vencimento: {mensalidade.vencimento}
                        {mensalidade.dataPagamento && ` • Pago em: ${mensalidade.dataPagamento}`}
                      </CardDescription>
                    </div>
                  </div>
                  {getStatusBadge(mensalidade.status)}
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <p className="text-2xl font-bold text-foreground">{mensalidade.valor}</p>
                  {mensalidade.status === "Pago" ? (
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      Comprovante
                    </Button>
                  ) : mensalidade.status === "Pendente" ? (
                    <Button className="bg-gradient-primary">Pagar Agora</Button>
                  ) : (
                    <Button variant="outline" disabled>Em breve</Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default Mensalidades;

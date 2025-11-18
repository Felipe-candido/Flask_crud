import Layout from "@/components/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { UtensilsCrossed, Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const Cardapios = () => {
  const cardapioSemanal = [
    {
      dia: "Segunda-feira",
      data: "18/03/2024",
      almoco: {
        principal: "Arroz, Feijão, Frango Grelhado",
        acompanhamento: "Salada de Alface e Tomate",
        sobremesa: "Banana",
      },
      lanche: "Suco de Laranja e Biscoito Integral",
    },
    {
      dia: "Terça-feira",
      data: "19/03/2024",
      almoco: {
        principal: "Arroz, Feijão, Carne Moída",
        acompanhamento: "Purê de Batata, Cenoura",
        sobremesa: "Maçã",
      },
      lanche: "Achocolatado e Pão Integral",
    },
    {
      dia: "Quarta-feira",
      data: "20/03/2024",
      almoco: {
        principal: "Arroz, Feijão, Peixe Assado",
        acompanhamento: "Brócolis, Salada de Repolho",
        sobremesa: "Melancia",
      },
      lanche: "Suco de Uva e Bolo de Cenoura",
    },
    {
      dia: "Quinta-feira",
      data: "21/03/2024",
      almoco: {
        principal: "Arroz, Feijão, Frango com Batata",
        acompanhamento: "Salada Verde, Beterraba",
        sobremesa: "Laranja",
      },
      lanche: "Vitamina de Morango e Torrada",
    },
    {
      dia: "Sexta-feira",
      data: "22/03/2024",
      almoco: {
        principal: "Arroz, Feijão, Carne Assada",
        acompanhamento: "Farofa, Vinagrete",
        sobremesa: "Abacaxi",
      },
      lanche: "Suco de Maracujá e Biscoito de Polvilho",
    },
  ];

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-accent rounded-xl flex items-center justify-center">
            <UtensilsCrossed className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Cardápios</h1>
            <p className="text-muted-foreground">Confira o cardápio semanal da escola</p>
          </div>
        </div>

        <Card className="bg-primary/5 border-primary/20">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 text-primary">
              <Calendar className="w-5 h-5" />
              <p className="font-semibold">Semana de 18 a 22 de Março de 2024</p>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-4">
          {cardapioSemanal.map((item, index) => (
            <Card key={index} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-xl flex items-center gap-2">
                      {item.dia}
                      {index === 0 && <Badge className="bg-primary">Hoje</Badge>}
                    </CardTitle>
                    <CardDescription>{item.data}</CardDescription>
                  </div>
                  <UtensilsCrossed className="w-6 h-6 text-accent" />
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full"></span>
                    Almoço
                  </h4>
                  <div className="ml-4 space-y-1 text-sm">
                    <p className="text-foreground">
                      <span className="font-medium">Principal:</span> {item.almoco.principal}
                    </p>
                    <p className="text-foreground">
                      <span className="font-medium">Acompanhamento:</span> {item.almoco.acompanhamento}
                    </p>
                    <p className="text-foreground">
                      <span className="font-medium">Sobremesa:</span> {item.almoco.sobremesa}
                    </p>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                    <span className="w-2 h-2 bg-secondary rounded-full"></span>
                    Lanche da Tarde
                  </h4>
                  <p className="ml-4 text-sm text-foreground">{item.lanche}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default Cardapios;

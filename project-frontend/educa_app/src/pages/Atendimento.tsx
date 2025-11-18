import Layout from "@/components/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MessageSquare, Send, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { toast } from "sonner";

const Atendimento = () => {
  const [assunto, setAssunto] = useState("");
  const [mensagem, setMensagem] = useState("");

  const mensagensAnteriores = [
    {
      assunto: "Dúvida sobre trabalho de História",
      professor: "Profª. Ana Santos",
      data: "15/03/2024",
      status: "Respondida",
      ultimaMensagem: "Obrigada pela explicação, professora!",
    },
    {
      assunto: "Solicitação de material complementar",
      professor: "Prof. Carlos Silva",
      data: "13/03/2024",
      status: "Aguardando",
      ultimaMensagem: "Gostaria de receber exercícios extras de matemática.",
    },
    {
      assunto: "Reunião de pais",
      professor: "Coordenação",
      data: "10/03/2024",
      status: "Respondida",
      ultimaMensagem: "A reunião será dia 25/03 às 19h.",
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Mensagem enviada com sucesso!");
    setAssunto("");
    setMensagem("");
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
            <MessageSquare className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Atendimento</h1>
            <p className="text-muted-foreground">Comunicação entre pais, alunos e professores</p>
          </div>
        </div>

        {/* Nova Mensagem */}
        <Card>
          <CardHeader>
            <CardTitle>Nova Mensagem</CardTitle>
            <CardDescription>Envie uma mensagem para os professores ou coordenação</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="assunto">Assunto</Label>
                <Input
                  id="assunto"
                  placeholder="Digite o assunto da mensagem"
                  value={assunto}
                  onChange={(e) => setAssunto(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="mensagem">Mensagem</Label>
                <Textarea
                  id="mensagem"
                  placeholder="Digite sua mensagem aqui..."
                  rows={6}
                  value={mensagem}
                  onChange={(e) => setMensagem(e.target.value)}
                  required
                />
              </div>
              <Button type="submit" className="bg-gradient-primary w-full md:w-auto">
                <Send className="w-4 h-4 mr-2" />
                Enviar Mensagem
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Mensagens Anteriores */}
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-4">Mensagens Anteriores</h2>
          <div className="grid gap-4">
            {mensagensAnteriores.map((msg, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow cursor-pointer">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center">
                        <User className="w-5 h-5 text-muted-foreground" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{msg.assunto}</CardTitle>
                        <CardDescription className="flex items-center gap-2 mt-1">
                          <span>{msg.professor}</span>
                          <span>•</span>
                          <span>{msg.data}</span>
                        </CardDescription>
                      </div>
                    </div>
                    <Badge 
                      variant={msg.status === "Respondida" ? "default" : "secondary"}
                      className={msg.status === "Respondida" ? "bg-secondary" : ""}
                    >
                      {msg.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground italic">
                    "{msg.ultimaMensagem}"
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Atendimento;

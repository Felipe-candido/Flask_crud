import Layout from "@/components/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Download, BookOpen } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const Materiais = () => {
  const materiais = [
    {
      titulo: "Matemática - Equações do 2º Grau",
      disciplina: "Matemática",
      professor: "Prof. Carlos Silva",
      tipo: "PDF",
      tamanho: "2.5 MB",
      data: "15/03/2024",
    },
    {
      titulo: "História - Revolução Industrial",
      disciplina: "História",
      professor: "Profª. Ana Santos",
      tipo: "PDF",
      tamanho: "3.1 MB",
      data: "14/03/2024",
    },
    {
      titulo: "Português - Análise Sintática",
      disciplina: "Português",
      professor: "Profª. Maria Costa",
      tipo: "PDF",
      tamanho: "1.8 MB",
      data: "13/03/2024",
    },
    {
      titulo: "Física - Leis de Newton",
      disciplina: "Física",
      professor: "Prof. João Oliveira",
      tipo: "PDF",
      tamanho: "2.2 MB",
      data: "12/03/2024",
    },
  ];

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center">
            <BookOpen className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Materiais de Aula</h1>
            <p className="text-muted-foreground">Acesse apostilas, slides e conteúdos</p>
          </div>
        </div>

        <div className="grid gap-4">
          {materiais.map((material, index) => (
            <Card key={index} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <CardTitle className="text-xl">{material.titulo}</CardTitle>
                    <CardDescription className="flex flex-wrap gap-2">
                      <Badge variant="secondary">{material.disciplina}</Badge>
                      <span className="text-sm">{material.professor}</span>
                    </CardDescription>
                  </div>
                  <FileText className="w-8 h-8 text-primary" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span>{material.tipo}</span>
                    <span>•</span>
                    <span>{material.tamanho}</span>
                    <span>•</span>
                    <span>{material.data}</span>
                  </div>
                  <Button size="sm" className="bg-gradient-primary">
                    <Download className="w-4 h-4 mr-2" />
                    Baixar
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default Materiais;

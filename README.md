# Generator PDF

Gerador de PDF em Next.js.

## Desenvolvimento

    npm install
    npm run dev

Abra http://localhost:3000 e informe **demo** para visualizar um documento com
dados fictícios.

## Dados de demonstração

Os arquivos src/app/0000000001.json e src/pages/api/data.json, assim como o
objeto datasTeste em src/app/components/pdf/pdfDocumentComponent.tsx, contêm
apenas dados fictícios. Não versione dados pessoais reais.

## Proxy de dados

A rota GET /api/hello?url=... aceita somente URLs HTTPS de hosts autorizados.
Por padrão, nenhuma origem externa está autorizada; somente a entrada demo funciona.
Para permitir uma origem confiável, adicione o hostname exato a ALLOWED_HOSTS em
src/pages/api/hello.ts ou defina PROXY_ALLOWED_HOSTS (hosts separados por vírgula),
conforme .env.example.

A rota bloqueia endereços internos e redirecionamentos, aceita apenas respostas
JSON e limita a resposta a 1 MiB. O DNS e a requisição têm limite de 5 segundos cada.

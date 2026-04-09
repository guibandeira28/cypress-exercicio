# Plano de Casos de Teste – Login  
**Sistema:** https://practicetestautomation.com/practice-test-login/  
**Versão:** 1.0  
**Data:** 09/04/2026  
**Responsável:** Analista de Testes QA Sênior  

---  

## Índice
| CT | Título | Tipo | Prioridade |
|----|--------|------|------------|
| CT-001 | Login de usuário com sucesso | Funcional | Alta |
| CT-002 | Login com usuário inválido | Negativo | Alta |
| CT-003 | Login com senha inválida | Negativo | Alta |
| CT-004 | Validação de campos obrigatórios – usuário em branco | Negativo | Média |
| CT-005 | Validação de campos obrigatórios – senha em branco | Negativo | Média |
| CT-006 | Validação de campos obrigatórios – usuário e senha em branco | Negativo | Média |
| CT-007 | Verificação de bloqueio após múltiplas tentativas falhas | Negativo | Baixa |
| CT-008 | Verificação de responsividade da página de login (desktop & mobile) | Usabilidade | Média |

---  

## CT-001 – Login de usuário com sucesso
**Pré‑condições:**  
- O usuário já está cadastrado no sistema com as credenciais válidas:  
  - **Username:** `student`  
  - **Password:** `Password123`  
- Navegador aberto na URL da página de login.  

**Passos:**  
1. Inserir `student` no campo **Username**.  
2. Inserir `Password123` no campo **Password**.  
3. Clicar no botão **Submit**.  

**Resultado Esperado:**  
- O usuário é redirecionado para a página **Secure Area** (`/secure`).  
- O cabeçalho da página exibe a mensagem **“Welcome to the Secure Area. When you are done click logout below.”**  
- O botão **Logout** está visível.  
- O URL contém `/secure`.  

**Prioridade:** Alta  
**Tipo:** Funcional  

---  

## CT-002 – Login com usuário inválido
**Pré‑condições:**  
- Navegador aberto na página de login.  

**Passos:**  
1. Inserir `invalidUser` no campo **Username**.  
2. Inserir `Password123` (senha válida) no campo **Password**.  
3. Clicar no botão **Submit**.  

**Resultado Esperado:**  
- A página permanece na tela de login.  
- É exibida a mensagem de erro **“Your username is invalid!”** em vermelho.  
- O campo **Username** permanece preenchido com o valor inserido.  

**Prioridade:** Alta  
**Tipo:** Negativo  

---  

## CT-003 – Login com senha inválida
**Pré‑condições:**  
- Navegador aberto na página de login.  

**Passos:**  
1. Inserir `student` no campo **Username**.  
2. Inserir `WrongPass` no campo **Password**.  
3. Clicar no botão **Submit**.  

**Resultado Esperado:**  
- A página permanece na tela de login.  
- É exibida a mensagem de erro **“Your password is invalid!”** em vermelho.  
- O campo **Password** é limpo após o erro.  

**Prioridade:** Alta  
**Tipo:** Negativo  

---  

## CT-004 – Validação de campos obrigatórios – usuário em branco
**Pré‑condições:**  
- Navegador aberto na página de login.  

**Passos:**  
1. Deixar o campo **Username** vazio.  
2. Inserir `Password123` no campo **Password**.  
3. Clicar no botão **Submit**.  

**Resultado Esperado:**  
- O botão **Submit** permanece desabilitado **OU** (dependendo da implementação) a mensagem **“Username is required”** é exibida.  
- O login não é processado.  

**Prioridade:** Média  
**Tipo:** Negativo  

---  

## CT-005 – Validação de campos obrigatórios – senha em branco
**Pré‑condições:**  
- Navegador aberto na página de login.  

**Passos:**  
1. Inserir `student` no campo **Username**.  
2. Deixar o campo **Password** vazio.  
3. Clicar no botão **Submit**.  

**Resultado Esperado:**  
- O botão **Submit** permanece desabilitado **OU** a mensagem **“Password is required”** é exibida.  
- O login não é processado.  

**Prioridade:** Média  
**Tipo:** Negativo  

---  

## CT-006 – Validação de campos obrigatórios – usuário e senha em branco
**Pré‑condições:**  
- Navegador aberto na página de login.  

**Passos:**  
1. Deixar ambos os campos (**Username** e **Password**) vazios.  
2. Clicar no botão **Submit**.  

**Resultado Esperado:**  
- O botão **Submit** está desabilitado ou, ao ser clicado, são exibidas mensagens de erro para ambos os campos:  
  - **“Username is required”**  
  - **“Password is required”**  
- Nenhum request de autenticação é enviado ao servidor.  

**Prioridade:** Média  
**Tipo:** Negativo  

---  

## CT-007 – Verificação de bloqueio após múltiplas tentativas falhas
**Pré‑condições:**  
- Navegador aberto na página de login.  

**Passos:**  
1. Repetir o **CT-002** (usuário inválido) 5 vezes consecutivas sem fechar o navegador.  
2. Na quinta tentativa, observar o comportamento da aplicação.  

**Resultado Esperado:**  
- Após um número definido de tentativas (ex.: 5), a aplicação exibe uma mensagem de bloqueio temporário, como **“Too many failed login attempts. Please try again later.”**  
- O botão **Submit** pode ficar desabilitado por um período ou a conta pode ser temporariamente bloqueada.  

**Prioridade:** Baixa (dependendo da política de segurança)  
**Tipo:** Negativo  

---  

## CT-008 – Verificação de responsividade da página de login (desktop & mobile)
**Pré‑condições:**  
- Navegador configurado para modo **Desktop** (largura ≥ 1024 px) e **Mobile** (largura ≤ 375 px).  

**Passos (Desktop):**  
1. Acessar a página de login em modo Desktop.  
2. Verificar o posicionamento dos campos **Username**, **Password** e do botão **Submit**.  

**Passos (Mobile):**  
1. Alterar a viewport para tamanho de dispositivo móvel.  
2. Repetir os passos 1‑2.  

**Resultado Esperado:**  
- Todos os elementos são visíveis, legíveis e utilizáveis em ambas as resoluções.  
- Não há sobreposição de campos ou truncamento de texto.  
- O botão **Submit** ocupa largura adequada para toque em dispositivos móveis.  

**Prioridade:** Média  
**Tipo:** Usabilidade  

---  

### Observações Gerais
- **Ambiente de Teste:** Chrome 124, Firefox 124, Edge 124 – versões mais recentes.  
- **Dados de Teste:** Utilizar a conta padrão (`student` / `Password123`) para casos positivos.  
- **Critério de Aceite:** Todos os casos acima devem ser executados com sucesso antes da liberação da funcionalidade de login para produção.  

---  

*Documento gerado por:* **[Seu Nome] – Analista de Testes QA Sênior**  
*Data de emissão:* 09/04/2026
# Plano de Teste  

**Sistema:** [Practice Test – Login](https://practicetestautomation.com/practice-test-login/)  

**Versão:** 1.0  
**Data:** 09/04/2026  
**Responsável:** QA Lead – *[Nome do QA Lead]*  

---  

## 1. Objetivo  

Garantir que o fluxo de autenticação da aplicação **Practice Test – Login** atenda aos requisitos funcionais e não‑funcionais, validando:

1. Login bem‑sucedido com credenciais corretas.  
2. Tratamento adequado de usuário inexistente.  
3. Tratamento adequado de senha incorreta.  
4. Validação de campos obrigatórios (e‑mail e senha) quando deixados em branco.  

O plano visa detectar defeitos antes da liberação para produção, assegurando a experiência do usuário e a conformidade com as políticas de segurança da informação.

---

## 2. Escopo  

| **Incluído** | **Excluído** |
|--------------|--------------|
| • Testes funcionais do formulário de login (campos, botões, mensagens).<br>• Testes de usabilidade básica (ex.: foco, ordem de tabulação).<br>• Testes de compatibilidade em navegadores suportados (Chrome, Firefox, Edge).<br>• Testes de regressão para garantir que alterações não quebrem funcionalidades existentes. | • Testes de performance (carga, stress).<br>• Testes de segurança avançada (SQL Injection, XSS).<br>• Testes de integração com sistemas externos (ex.: SSO, LDAP).<br>• Testes de acessibilidade avançada (WCAG 2.1 nível AA). |

---

## 3. Estratégia de Testes  

1. **Abordagem:**  
   - **Teste caixa‑preta** baseado nos requisitos de negócio e nas histórias de usuário.  
   - **Teste de caminho feliz** para o cenário de login bem‑sucedido.  
   - **Teste de caminhos negativos** para validar mensagens de erro e bloqueios de entrada.  

2. **Níveis de teste:**  
   - **Teste de Unidade:** Não aplicável (frontend estático).  
   - **Teste de Integração:** Verificação da comunicação entre a UI e o endpoint de autenticação.  
   - **Teste de Sistema:** Execução dos casos de teste no ambiente de teste configurado.  

3. **Ferramentas:**  
   - **Selenium WebDriver** (JavaScript/TypeScript) para automação de UI.  
   - **Postman** para validar respostas da API de login (opcional).  
   - **Jira** para gerenciamento de defeitos.  
   - **TestRail** (ou planilha equivalente) para rastreabilidade de casos de teste.  

4. **Critérios de aceitação:**  
   - Todas as funcionalidades descritas nos cenários devem ser executadas com **pelo menos 95 % de cobertura**.  
   - Nenhum defeito crítico (Severity 1) pode permanecer aberto ao final da fase de teste.  

---

## 4. Tipos de Teste  

| Tipo de Teste | Descrição | Ferramenta(s) |
|---------------|-----------|---------------|
| **Funcional** | Verificação de requisitos de login (campos, botões, mensagens). | Selenium, TestRail |
| **Regressão** | Re‑execução de casos críticos após correções ou alterações. | Selenium, CI pipeline (GitHub Actions) |
| **Usabilidade** | Checagem de foco, ordem de tabulação e feedback visual. | Manual + Selenium |
| **Compatibilidade** | Execução em diferentes navegadores e resoluções de tela. | BrowserStack (ou máquinas virtuais) |
| **Segurança Básica** | Confirmação de que a senha não é exibida em texto plano e que a comunicação usa HTTPS. | Manual + OWASP ZAP (verificação rápida) |

---

## 5. Ambiente de Teste  

| **Componente** | **Versão / Configuração** |
|----------------|---------------------------|
| Sistema Operacional | Windows 10 / macOS 13 (ambos) |
| Navegadores | Chrome 119, Firefox 119, Edge 119 |
| URL de Teste | `https://practicetestautomation.com/practice-test-login/` |
| Servidor de Teste | Ambiente de homologação (sem dependência de banco de dados externo) |
| Dados de Teste | Usuário válido: `student` / Senha válida: `Password123`<br>Usuário inválido: `invalid_user`<br>Senha inválida: `WrongPass!` |
| Ferramentas | Selenium Grid (3 nós), Node.js 20, Maven 3.9, GitHub Actions (CI) |
| Acesso | VPN corporativa (se necessário) |

---

## 6. Critérios de Entrada  

- Requisitos de login aprovados e assinados pelo Product Owner.  
- Ambiente de teste configurado e disponível (URL acessível, navegadores instalados).  
- Dados de teste criados e validados.  
- Scripts de automação desenvolvidos e revisados (code review concluído).  
- Plano de teste revisado e aprovado pela equipe de QA e PO.  

---

## 7. Critérios de Saída  

- Todos os casos de teste executados e com status **Pass** ou **Fail** devidamente registrados.  
- Defeitos críticos (Severity 1) resolvidos e re‑testados com sucesso.  
- Cobertura de teste ≥ 95 % dos requisitos de login.  
- Relatório de teste entregue ao PO e à gerência de desenvolvimento.  
- Aprovação formal de liberação (assinatura do QA Lead e do PO).  

---

## 8. Riscos  

| **Risco** | **Impacto** | **Probabilidade** | **Mitigação** |
|-----------|-------------|-------------------|---------------|
| Instabilidade da aplicação de teste (downtime) | Bloqueio da execução de testes | Médio | Agendar janela de teste fora do horário de pico; monitorar disponibilidade via ping. |
| Alteração inesperada na API de autenticação | Falha de testes automatizados | Baixo | Manter contrato de API versionado; incluir testes de contrato (contract testing). |
| Navegadores não suportados pelos desenvolvedores | Falha de compatibilidade | Baixo | Limitar escopo aos navegadores oficialmente suportados; validar lista com a equipe de desenvolvimento. |
| Dados de teste expirados ou bloqueados | Impossibilidade de validar cenários | Médio | Automatizar a criação de usuários de teste via API (se disponível) ou solicitar renovação periódica. |
| Falta de recursos de hardware para execução paralela | Aumento do tempo de execução | Baixo | Utilizar Selenium Grid ou serviços em nuvem (BrowserStack) para paralelismo. |

---

## 9. Cronograma  

| **Atividade** | **Responsável** | **Início** | **Término** | **Duração** |
|---------------|----------------|------------|------------|------------|
| Revisão de requisitos e aprovação | PO / BA | 02/04/2026 | 03/04/2026 | 2 dias |
| Preparação do ambiente de teste | Infra / QA | 04/04/2026 | 05/04/2026 | 2 dias |
| Criação e revisão de casos de teste | QA Analyst | 06/04/2026 | 07/04/2026 | 2 dias |
| Desenvolvimento de scripts de automação | QA Automation Engineer | 06/04/2026 | 09/04/2026 | 4 dias |
| Execução de testes funcionais (manual + automatizado) | QA Team | 10/04/2026 | 12/04/2026 | 3 dias |
| Execução de testes de compatibilidade | QA Team | 13/04/2026 | 14/04/2026 | 2 dias |
| Análise de resultados e reporte de defeitos | QA Lead | 15/04/2026 | 16/04/2026 | 2 dias |
| Correção de defeitos críticos | Dev Team | 17/04/2026 | 19/04/2026 | 3 dias |
| Re‑testes e regressão | QA Team | 20/04/2026 | 21/04/2026 | 2 dias |
| Elaboração do relatório final e aprovação de liberação | QA Lead / PO | 22/04/2026 | 23/04/2026 | 2 dias |
| **Encerramento** | QA Lead | 24/04/2026 | 24/04/2026 | 1 dia |

> **Observação:** O cronograma está sujeito a ajustes conforme a disponibilidade da equipe e eventuais bloqueios identificados durante a fase de execução.

---  

*Este Plano de Teste foi elaborado de acordo com as melhores práticas de QA e está alinhado aos objetivos de qualidade da organização.*
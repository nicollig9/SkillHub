-- ============================================================================
-- SkillHub: Seed Idempotente de Empresas, Vagas e Badges Requeridas (Curitiba/RMC)
-- Fonte: src/data/jobsData.ts (18 oportunidades, id_vaga 101..118)
-- Seguro para reexecucao: usa ON CONFLICT DO NOTHING e respeita todas as FKs.
-- ============================================================================

BEGIN;

-- 1. Garante as empresas parceiras em public.empresas (sem duplicar e-mails/CNPJs)
INSERT INTO public.empresas (razao_social, cnpj, email, validado_cnpj)
VALUES
  ('Bosch Curitiba (Unidade CIC)', '45.123.456/0001-92', 'rh.bosch@skillhub-demo.com.br', true),
  ('Positivo Tecnologia S.A.', '02.438.455/0001-76', 'rh.positivo@skillhub-demo.com.br', true),
  ('Complexo Hospitalar Pequeno Príncipe', '76.100.103/0001-28', 'rh.pequenoprincipe@skillhub-demo.com.br', true),
  ('Contabilizei Tecnologia', '19.100.104/0001-04', 'rh.contabilizei@skillhub-demo.com.br', true),
  ('Volvo Group Latin America (CIC)', '76.100.105/0001-38', 'rh.volvo@skillhub-demo.com.br', true),
  ('MadeiraMadeira E-commerce', '10.100.106/0001-52', 'rh.madeiraecommerce@skillhub-demo.com.br', true),
  ('Olist E-commerce Ecosystem', '18.100.107/0001-44', 'rh.olist@skillhub-demo.com.br', true),
  ('Complexo Industrial Renault do Brasil', '00.100.108/0001-09', 'rh.renaultfabrica@skillhub-demo.com.br', true),
  ('Rede de Supermercados Condor (Hiper Boqueirão)', '76.100.109/0004-18', 'rh.condorboqueirao@skillhub-demo.com.br', true),
  ('Aker Solutions Subsea Systems (CIC)', '03.100.110/0001-85', 'rh.akersolutions@skillhub-demo.com.br', true),
  ('Exeed Cloud Solutions (Cabral)', '22.100.111/0001-99', 'rh.exeed@skillhub-demo.com.br', true),
  ('Klabin S.A. (Unidade Araucária)', '89.100.112/0001-20', 'rh.klabin@skillhub-demo.com.br', true),
  ('Copel Distribuição (Sede Batel)', '04.100.113/0001-51', 'rh.copel@skillhub-demo.com.br', true),
  ('Ambev Centro de Distribuição Curitiba', '07.100.114/0001-60', 'rh.ambev@skillhub-demo.com.br', true),
  ('Furukawa Electric LatAm (CIC)', '51.100.115/0001-40', 'rh.furukawa@skillhub-demo.com.br', true),
  ('Electrolux do Brasil (Sede Guabirotuba)', '76.100.116/0001-07', 'rh.electrolux@skillhub-demo.com.br', true),
  ('Grupo Boticário (Sede São José dos Pinhais)', '77.100.117/0001-50', 'rh.boticariosjp@skillhub-demo.com.br', true),
  ('Hub Tech Curitiba Inovação', '32.100.118/0001-88', 'rh.hubtech@skillhub-demo.com.br', true)
ON CONFLICT DO NOTHING;

-- 2. Popula public.vagas com id_vaga 101..118 (alinhado ao numericId de jobsData.ts)
INSERT INTO public.vagas (id_vaga, id_empresa, titulo, descricao, status, bairro_vaga)
SELECT
  v.id_vaga,
  e.id_empresa,
  v.titulo,
  v.descricao,
  'ATIVA',
  v.bairro_vaga
FROM (
  VALUES
    (101, 'Bosch Curitiba (Unidade CIC)', 'Jovem Aprendiz em Logística e Suprimentos', 'Atuação no centro logístico e de suprimentos industriais da Bosch. O jovem atuará no controle e conferência de componentes, lançamento de notas e suporte na organização do almoxarifado.', 'CIC'),
    (102, 'Positivo Tecnologia S.A.', 'Estágio em Business Intelligence e Power BI', 'Oportunidade para estudantes universitários nas áreas de Tecnologia, Administração ou Engenharia que desejam dominar inteligência de dados, modelagem DAX e relatórios executivos no Power BI.', 'CIC'),
    (103, 'Complexo Hospitalar Pequeno Príncipe', 'Jovem Aprendiz em Atendimento e Recepção Hospitalar', 'Recepção humanizada de famílias e pacientes, direcionamento de guias ambulatoriais, confirmação de consultas e suporte no atendimento telefônico e balcão.', 'Batel'),
    (104, 'Contabilizei Tecnologia', 'Analista de Dados Júnior (Financeiro & Operações)', 'Apoio direto à diretoria financeira na automatização de conciliações bancárias, identificação de inconsistências em declarações contábeis e modelagem de projeções orçamentárias em Power BI e planilhas avançadas.', 'Rebouças'),
    (105, 'Volvo Group Latin America (CIC)', 'Estágio em Gestão Estratégica de Projetos e PMO', 'Atuação integrada ao escritório global de projetos da Volvo em Curitiba. O estagiário acompanhará cronogramas de lançamentos de caminhões e ônibus elétricos, atas de governança e monitoramento de riscos com metodologias ágeis e tradicionais.', 'CIC'),
    (106, 'MadeiraMadeira E-commerce', 'Assistente de Customer Experience (CX) e Ouvidoria Júnior', 'Resolução em segundo nível de solicitações de clientes em canais de alto impacto (Reclame Aqui, Consumidor.gov e Procon). Foco em retenção, negociação empática e retroalimentação do time de logística.', 'Centro'),
    (107, 'Olist E-commerce Ecosystem', 'Estágio em Operações e Sucesso do Lojista', 'Acompanhamento do onboarding de pequenos e médios varejistas nos maiores marketplaces do país. O estagiário audita cadastros de produtos, valida integrações de estoque e apoia na melhoria dos prazos de envio.', 'Rebouças'),
    (108, 'Complexo Industrial Renault do Brasil', 'Jovem Aprendiz em Rotinas Administrativas de Fábrica', 'Atuação na área de suporte administrativo à linha de montagem e estamparia da Renault. O jovem participa da impressão de fichas de processo, arquivamento de laudos de qualidade e controle de crachás e EPIs.', 'Borda do Campo'),
    (109, 'Rede de Supermercados Condor (Hiper Boqueirão)', 'Jovem Aprendiz em Recursos Humanos e Atendimento', 'Suporte no setor de gestão de pessoas e administração de pessoal da loja. Apoio no recebimento de atestados médicos, conferência de escalas de folgas e atendimento a dúvidas de colaboradores.', 'Boqueirão'),
    (110, 'Aker Solutions Subsea Systems (CIC)', 'Estágio em Planejamento e Metodologias Ágeis de Projetos', 'Acompanhamento do desenvolvimento de sistemas de alta complexidade para o setor de energia. O estagiário atuará na facilitação de squads ágeis, monitoramento de entregas de engenharia e métricas de produtividade.', 'CIC'),
    (111, 'Exeed Cloud Solutions (Cabral)', 'Estágio em Suporte Técnico, Nuvem e Ferramentas Digitais', 'Atendimento e suporte técnico de primeiro nível para empresas que utilizam Microsoft 365, Google Workspace e infraestrutura em nuvem. O estagiário aprenderá resolução de incidentes, gestão de acessos e segurança cibernética básica.', 'Cabral'),
    (112, 'Klabin S.A. (Unidade Araucária)', 'Jovem Aprendiz em Logística e Expedição Florestal/Papel', 'Atuação na expedição de embalagens de papelão e celulose da Klabin em Araucária. Apoio na pesagem de caminhões, conferência de etiquetas de código de barras e preenchimento de romaneios de transporte.', 'Thomaz Coelho'),
    (113, 'Copel Distribuição (Sede Batel)', 'Jovem Aprendiz em Suporte Administrativo e Atendimento Digital', 'Apoio ao setor de relacionamento com clientes e ouvidoria da concessionária de energia do Paraná. Triagem de protocolos, resposta a e-mails institucionais e organização de relatórios de satisfação.', 'Batel'),
    (114, 'Ambev Centro de Distribuição Curitiba', 'Assistente de Operações Logísticas e Distribuição Júnior', 'Planejamento e roteirização da frota de caminhões que abastece o varejo da Grande Curitiba. O assistente monitora indicadores de devolução de produtos (DPO), tempo de carga/descarga e produtividade dos motoristas.', 'Boqueirão'),
    (115, 'Furukawa Electric LatAm (CIC)', 'Estágio em Automação de Processos e Planilhas Avançadas', 'Atuação na equipe de Excelência Operacional da fabricante global de fibra óptica. O estagiário desenvolverá automações em planilhas, dashboards de produtividade e apoio na integração de dados entre sistemas legados e a nuvem.', 'CIC'),
    (116, 'Electrolux do Brasil (Sede Guabirotuba)', 'Estágio em Transformação Digital e Inovação Corporativa', 'Apoio aos programas de inovação aberta, hackathons corporativos e digitalização de rotinas no hub latino-americano da Electrolux em Curitiba. O estagiário atuará na conexão entre áreas de negócio e soluções tecnológicas.', 'Guabirotuba'),
    (117, 'Grupo Boticário (Sede São José dos Pinhais)', 'Estágio em Experiência do Cliente e Relacionamento de Marca', 'Atuação na área de Customer Experience e Ouvidoria do maior ecossistema de beleza do Brasil. Acompanhamento de jornadas de revendedoras e consumidores finais, análise de sentimento em redes sociais e indicadores de fidelização.', 'Centro'),
    (118, 'Hub Tech Curitiba Inovação', 'Desenvolvedor(a) Front-End Júnior (React & Next.js)', 'Construção e sustentação de interfaces web responsivas, componentes acessíveis e painéis em React, Next.js e Tailwind CSS para plataformas SaaS educacionais e de recrutamento.', 'Batel')
) AS v(id_vaga, razao_social, titulo, descricao, bairro_vaga)
JOIN public.empresas e
  ON e.razao_social = v.razao_social
ON CONFLICT (id_vaga) DO NOTHING;

-- Atualiza a sequence de public.vagas para evitar colisao em futuras publicacoes
SELECT setval(
  'public.vagas_id_vaga_seq',
  GREATEST((SELECT COALESCE(MAX(id_vaga), 1) FROM public.vagas), 118),
  true
);

-- 3. Popula public.vagas_badges_requeridas vinculando aos badges reais de public.badges
INSERT INTO public.vagas_badges_requeridas (id_vaga, id_badge)
SELECT v.id_vaga, b.id_badge
FROM (
  VALUES
    (101, 'Currículo Campeão'),
    (101, 'Direitos & Legislação'),
    (102, 'Excel Fundamentos'),
    (102, 'Mestre em Ferramentas Digitais'),
    (103, 'Especialista em Comunicação Corporativa'),
    (103, 'Profissional de Alta Postura & Ética'),
    (104, 'Mestre em Ferramentas Digitais'),
    (104, 'Excel & Ferramentas de Escritório'),
    (105, 'Mestre em Foco e Produtividade'),
    (105, 'Especialista em IA & Automação Corporativa'),
    (106, 'Excelência em Atendimento'),
    (106, 'Solucionador Criativo de Problemas'),
    (107, 'Especialista em Comunicação Corporativa'),
    (107, 'Gestão do Tempo & Foco'),
    (108, 'Especialista em Rotinas Administrativas'),
    (108, 'Profissional de Alta Postura & Ética'),
    (109, 'Especialista em Soft Skills'),
    (109, 'Especialista em LGPD & Dados'),
    (110, 'Mestre em Foco e Produtividade'),
    (110, 'Mestre da Produtividade'),
    (111, 'Mestre em Ferramentas Digitais'),
    (111, 'Segurança Digital & Nuvem'),
    (112, 'Especialista em Rotinas Administrativas'),
    (112, 'Assistente Administrativo Profissional'),
    (113, 'Especialista em Comunicação Corporativa'),
    (113, 'Profissional de Alta Postura & Ética'),
    (114, 'Excel Fundamentos'),
    (114, 'Assistente Administrativo Profissional'),
    (115, 'Excel & Ferramentas de Escritório'),
    (115, 'Especialista em IA & Automação Corporativa'),
    (116, 'Especialista em IA & Automação Corporativa'),
    (116, 'Solucionador Criativo de Problemas'),
    (117, 'Excelência em Atendimento'),
    (117, 'Especialista em Soft Skills'),
    (118, 'Mestre em Ferramentas Digitais'),
    (118, 'Mestre em Foco e Produtividade')
) AS m(id_vaga, badge_titulo)
JOIN public.vagas v ON v.id_vaga = m.id_vaga
JOIN public.badges b ON b.titulo = m.badge_titulo
ON CONFLICT (id_vaga, id_badge) DO NOTHING;

COMMIT;

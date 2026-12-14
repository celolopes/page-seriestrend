import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { LegalSection } from "@/components/LegalPage";
import { pageAlternates } from "@/lib/site-seo";

export const metadata: Metadata = {
  alternates: pageAlternates("privacy", "pt-BR"),
  title: "Política de Privacidade | SeriesTrend",
  description:
    "Política de Privacidade do aplicativo SeriesTrend - Como tratamos seus dados e informações pessoais",
};

export default function PrivacyPolicy() {
  return (
    <LegalPage language="pt-BR" kind="privacy">
      <LegalSection id="introduction" title="Introdução">
        <p>
          A SeriesTrend (&quot;nós&quot;, &quot;nosso&quot; ou &quot;nossos&quot;) está comprometida em
          proteger a privacidade dos usuários do aplicativo SeriesTrend
          (&quot;Aplicativo&quot;). Esta Política de Privacidade explica como
          coletamos, usamos, divulgamos e protegemos suas informações quando
          você utiliza nosso Aplicativo.
        </p>
        <p>
          Ao usar o SeriesTrend, você concorda com a coleta e uso de
          informações de acordo com esta política. As informações pessoais
          que coletamos são utilizadas apenas para fornecer e melhorar o
          Aplicativo. Não usaremos ou compartilharemos suas informações com
          ninguém, exceto conforme descrito nesta Política de Privacidade.
        </p>
      </LegalSection>

      <LegalSection id="collection" title="Informações que Coletamos">
        <p>
          Para proporcionar uma melhor experiência ao utilizar nosso
          Aplicativo, podemos coletar certos tipos de informações, incluindo
          mas não limitado a:
        </p>
        <h3>Informações de Conta</h3>
        <p>
          Quando você cria uma conta no SeriesTrend, podemos solicitar
          informações como nome de usuário, endereço de e-mail e senha.
          Estas informações são usadas para criar e gerenciar sua conta,
          autenticar seu acesso e personalizar sua experiência no
          Aplicativo.
        </p>
        <h3>Informações de Uso</h3>
        <p>
          Coletamos informações sobre como você utiliza o Aplicativo,
          incluindo séries que você acompanha, preferências de conteúdo,
          interações com outros usuários e funcionalidades que você utiliza.
          Estas informações nos ajudam a personalizar sua experiência e
          melhorar nossos serviços.
        </p>
        <h3>Informações do Dispositivo</h3>
        <p>
          Podemos coletar informações sobre o dispositivo que você usa para
          acessar o Aplicativo, incluindo modelo de hardware, sistema
          operacional, identificadores únicos de dispositivo e informações
          de rede móvel. Estas informações são utilizadas para melhorar o
          desempenho do Aplicativo e solucionar problemas técnicos.
        </p>
        <h3>Dados de Localização</h3>
        <p>
          Com sua permissão, podemos coletar e processar informações sobre
          sua localização aproximada. Estas informações são utilizadas para
          fornecer recursos baseados em localização e melhorar a relevância
          do conteúdo exibido.
        </p>
      </LegalSection>

      <LegalSection id="google-drive-backup" title="Backup de registros de humor no Google Drive (Android)">
        <p>
          No Android, usuários com Premium podem autorizar o SeriesTrend a usar o
          Google Drive para fazer backup e restaurar seus registros de humor.
          O Google armazena as cópias na área privada de dados do
          SeriesTrend na Conta do Google que você autorizou. A permissão{" "}
          <code>drive.appdata</code> dá ao SeriesTrend acesso apenas a essa
          área, que fica oculta na lista normal de arquivos do Drive.
        </p>
        <p>
          O backup pode incluir o humor e sua intensidade, identificadores e
          títulos de séries e episódios, datas, categorias de companhia e
          de local que você seleciona, tags e notas. O campo de local usa
          categorias selecionadas, não coleta coordenadas GPS. A cópia
          também pode conter a plataforma de origem, a versão do backup
          e uma referência à conta Trakt associada, quando aplicável.
        </p>
        <p>
          Após a autorização, o app agenda atualizações automáticas do backup
          quando você salva alterações nos registros. Ao inicializar o
          recurso, o app pode restaurar automaticamente os registros. Ele
          tenta usar a versão mais recente do histórico e, se ela estiver
          indisponível, tenta usar a cópia atual.
        </p>
        <h3>Retenção dos backups</h3>
        <p>
          O SeriesTrend grava a versão atual do backup e tenta manter as
          10 versões mais recentes no histórico. A limpeza pode falhar e deixar
          versões adicionais no Drive. O app não define um prazo de
          expiração para as cópias.
        </p>
        <p>
          Sair da conta ou limpar os dados no aparelho não apaga as cópias no
          Drive. Registros excluídos no aparelho podem permanecer em
          versões anteriores e reaparecer ao restaurar um backup.
        </p>
        <h3>Como excluir backups ou revogar o acesso</h3>
        <p>
          Para excluir as cópias, abra o Google Drive no navegador com a
          mesma Conta do Google. Em <strong>Configurações</strong>, abra{" "}
          <strong>Gerenciar aplicativos</strong> e use a opção de excluir
          os dados ocultos do SeriesTrend. Após a exclusão, essas cópias
          deixam de estar disponíveis para restauração. Consulte a{" "}
          <a href="https://support.google.com/drive/answer/6374270?hl=pt-BR">
            ajuda do Google Drive
          </a>
          .
        </p>
        <p>
          Você pode revogar o acesso nas{" "}
          <a href="https://myaccount.google.com/connections">
            conexões da sua Conta do Google
          </a>
          . Isso impede o SeriesTrend de acessar o Drive. Para remover
          cópias já armazenadas, use o controle de exclusão do Drive.
          Se a autorização continuar ativa após a exclusão, o SeriesTrend
          poderá criar um novo backup.
        </p>
      </LegalSection>

      <LegalSection id="use" title="Como Utilizamos Suas Informações">
        <p>
          As informações que coletamos são utilizadas para os seguintes
          propósitos:
        </p>
        <ul>
          <li>Fornecer, manter e melhorar o Aplicativo e seus recursos;</li>
          <li>
            Personalizar sua experiência com base em suas preferências e
            interações;
          </li>
          <li>Desenvolver novos recursos, produtos e serviços;</li>
          <li>
            Comunicar-se com você sobre atualizações, ofertas especiais e
            informações relevantes;
          </li>
          <li>
            Analisar tendências de uso e eficácia das funcionalidades do
            Aplicativo;
          </li>
          <li>
            Detectar, prevenir e solucionar problemas técnicos e de
            segurança;
          </li>
          <li>Cumprir obrigações legais e regulatórias.</li>
        </ul>
      </LegalSection>

      <LegalSection id="sharing" title="Compartilhamento e Divulgação de Informações">
        <p>
          Não vendemos ou alugamos suas informações pessoais a terceiros.
          Podemos compartilhar suas informações nas seguintes
          circunstâncias:
        </p>
        <h3>Parceiros de Serviço</h3>
        <p>
          Podemos compartilhar suas informações com empresas terceirizadas e
          indivíduos que nos auxiliam no fornecimento, manutenção e
          aprimoramento do Aplicativo (como provedores de hospedagem,
          análise de dados e atendimento ao cliente). Estes parceiros estão
          sujeitos a obrigações contratuais de confidencialidade e
          segurança.
        </p>
        <h3>Requisitos Legais</h3>
        <p>
          Podemos divulgar suas informações se exigido por lei, regulamento,
          processo legal ou solicitação governamental.
        </p>
        <h3>Proteção de Direitos</h3>
        <p>
          Podemos divulgar informações para proteger nossos direitos,
          propriedade ou segurança, bem como os de nossos usuários ou
          outros.
        </p>
        <h3>Transferências Comerciais</h3>
        <p>
          Se estivermos envolvidos em uma fusão, aquisição ou venda de
          ativos, suas informações podem ser transferidas como parte desse
          processo. Notificaremos você sobre qualquer mudança na propriedade
          ou uso de suas informações pessoais.
        </p>
      </LegalSection>

      <LegalSection id="security" title="Segurança de Dados">
        <p>
          A segurança de suas informações é importante para nós.
          Implementamos medidas técnicas, administrativas e físicas
          projetadas para proteger suas informações contra acesso não
          autorizado, perda, uso indevido ou alteração. No entanto, nenhum
          método de transmissão pela Internet ou método de armazenamento
          eletrônico é 100% seguro. Portanto, embora nos esforcemos para
          proteger suas informações pessoais, não podemos garantir sua
          segurança absoluta.
        </p>
      </LegalSection>

      <LegalSection id="advertising" title="Publicidade e Analytics">
        <p>
          Podemos utilizar serviços de terceiros para publicidade e análise
          de dados, como o Google Analytics e ferramentas de publicidade.
          Estes serviços podem coletar informações enviadas pelo seu
          dispositivo, incluindo páginas visitadas e interações dentro do
          Aplicativo. Para mais informações sobre como o Google coleta e
          processa dados, visite:{" "}
          <a
            href="https://policies.google.com/privacy"
            target="_blank"
            rel="noopener noreferrer"
          >
            https://policies.google.com/privacy
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection id="children" title="Privacidade de Crianças">
        <p>
          Nosso Aplicativo não é direcionado a pessoas menores de 13 anos.
          Não coletamos intencionalmente informações pessoais identificáveis
          de crianças menores de 13 anos. Se você é pai/mãe ou responsável e
          sabe que seu filho nos forneceu informações pessoais, entre em
          contato conosco para que possamos tomar as medidas necessárias.
        </p>
      </LegalSection>

      <LegalSection id="rights" title="Seus Direitos e Escolhas">
        <p>
          Você tem direitos relacionados às suas informações pessoais,
          incluindo:
        </p>
        <ul>
          <li>Acessar, corrigir ou excluir suas informações pessoais;</li>
          <li>Retirar seu consentimento a qualquer momento;</li>
          <li>Optar por não receber comunicações de marketing;</li>
          <li>
            Solicitar a restrição do processamento de suas informações;
          </li>
          <li>Solicitar a portabilidade de seus dados.</li>
        </ul>
        <p>
          Para exercer esses direitos, entre em contato conosco pelos canais
          abaixo. Para gerenciar suas cópias no Drive, consulte as{" "}
          <a href="#google-drive-backup">
            instruções sobre o backup
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection id="changes" title="Alterações a Esta Política de Privacidade">
        <p>
          Podemos atualizar nossa Política de Privacidade de tempos em
          tempos. Notificaremos você sobre quaisquer alterações publicando a
          nova Política de Privacidade nesta página e, se as alterações
          forem significativas, enviaremos uma notificação mais proeminente
          (como um e-mail ou uma notificação no Aplicativo).
        </p>
        <p>
          Recomendamos que você revise esta Política de Privacidade
          periodicamente para quaisquer alterações. As alterações a esta
          Política de Privacidade são efetivas quando publicadas nesta
          página.
        </p>
      </LegalSection>

      <LegalSection id="contact" title="Contato">
        <p>
          Se você tiver alguma dúvida sobre esta Política de Privacidade,
          entre em contato conosco:
        </p>
        <ul className="legal-contact">
          <li>
            <strong>Por e-mail:</strong> marcelo.cae@gmail.com
          </li>
          <li>
            <strong>Pelo formulário de contato:</strong>{" "}
            <Link href="/contato">
              Abrir formulário de contato
            </Link>
          </li>
        </ul>
      </LegalSection>
    </LegalPage>
  );
}

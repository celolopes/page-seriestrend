import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { LegalSection } from "@/components/LegalPage";
import { pageAlternates } from "@/lib/site-seo";

export const metadata: Metadata = {
  alternates: pageAlternates("terms", "pt-BR"),
  title: "Termos de Uso | SeriesTrend",
  description:
    "Termos de Uso do aplicativo SeriesTrend - Regras e condições para utilização do serviço",
};

export default function TermsOfService() {
  return (
    <LegalPage language="pt-BR" kind="terms">
      <LegalSection id="acceptance" title="1. Aceitação dos Termos">
        <p>
          Ao baixar, instalar ou usar o aplicativo SeriesTrend
          (&quot;Aplicativo&quot;), você concorda em ficar vinculado a estes Termos de
          Uso. Se você não concordar com qualquer parte destes termos, não
          poderá acessar ou usar nosso Aplicativo.
        </p>
      </LegalSection>

      <LegalSection id="changes" title="2. Alterações nos Termos">
        <p>
          Reservamo-nos o direito de modificar estes termos a qualquer
          momento. As alterações entrarão em vigor imediatamente após a
          publicação dos termos atualizados. Seu uso contínuo do Aplicativo
          após a publicação das alterações constituirá sua aceitação dos
          termos revisados.
        </p>
      </LegalSection>

      <LegalSection id="app-use" title="3. Uso do Aplicativo">
        <p>
          O SeriesTrend é um aplicativo projetado para ajudar os usuários a
          acompanhar tendências e informações sobre séries de TV. Ao usar
          nosso Aplicativo, você concorda em:
        </p>
        <ul>
          <li>
            Usar o Aplicativo apenas para fins legais e de acordo com estes
            Termos;
          </li>
          <li>
            Não usar o Aplicativo de qualquer maneira que possa danificar,
            desabilitar ou sobrecarregar nossos servidores ou redes;
          </li>
          <li>
            Não tentar acessar qualquer parte do Aplicativo por meios não
            autorizados;
          </li>
          <li>
            Não utilizar o Aplicativo para distribuir vírus, malware ou
            outros códigos maliciosos;
          </li>
          <li>
            Não coletar ou extrair dados de usuários sem consentimento;
          </li>
          <li>Seguir todas as leis aplicáveis ao usar o Aplicativo.</li>
        </ul>
      </LegalSection>

      <LegalSection id="account" title="4. Criação de Conta">
        <p>
          Algumas funcionalidades do Aplicativo podem exigir que você crie
          uma conta. Ao criar uma conta, você concorda em:
        </p>
        <ul>
          <li>Fornecer informações precisas, atuais e completas;</li>
          <li>Manter e atualizar suas informações conforme necessário;</li>
          <li>
            Ser responsável por manter a confidencialidade de sua senha e
            restringir o acesso à sua conta;
          </li>
          <li>
            Ser responsável por todas as atividades que ocorrerem sob sua
            conta;
          </li>
          <li>
            Notificar-nos imediatamente sobre qualquer uso não autorizado de
            sua conta.
          </li>
        </ul>
        <p>
          Caso você opte por autenticar ou conectar sua conta Trakt.tv ao
          Aplicativo, determinadas funcionalidades sociais e comunitárias do
          SeriesTrend poderão depender da identificação dessa conta com a
          comunidade oficial do Aplicativo no Trakt.tv.
        </p>
        <p>
          Para viabilizar tais funcionalidades, ao concluir a autenticação
          ou conexão de sua conta Trakt.tv, o SeriesTrend poderá seguir
          automaticamente a conta oficial <strong>@SeriesTrend</strong> no
          Trakt.tv em seu nome.
        </p>
        <p>
          Você poderá deixar de seguir a conta oficial{" "}
          <strong>@SeriesTrend</strong> a qualquer momento, diretamente no
          Trakt.tv. Contudo, a remoção desse vínculo poderá limitar,
          desabilitar ou impactar recursos sociais, comunitários ou de rede
          do Aplicativo que dependam dessa identificação.
        </p>
      </LegalSection>

      <LegalSection id="intellectual-property" title="5. Propriedade Intelectual">
        <p>
          O Aplicativo e todo o seu conteúdo, recursos e funcionalidades
          (incluindo, mas não limitado a, texto, gráficos, logotipos,
          design, software e código) são de propriedade do SeriesTrend e
          protegidos por leis nacionais e internacionais de propriedade
          intelectual.
        </p>
        <p>Você não está autorizado a:</p>
        <ul>
          <li>
            Modificar, desmontar, descompilar ou fazer engenharia reversa do
            Aplicativo;
          </li>
          <li>
            Remover avisos de direitos autorais, marcas registradas ou
            outros avisos de propriedade;
          </li>
          <li>
            Usar o conteúdo do Aplicativo para fins comerciais sem
            autorização prévia por escrito;
          </li>
          <li>
            Transferir, sublicenciar ou transferir seus direitos sob estes
            Termos.
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="user-content" title="6. Conteúdo do Usuário">
        <p>
          O Aplicativo pode permitir que você publique, vincule, armazene,
          compartilhe ou disponibilize certas informações, textos, gráficos,
          vídeos ou outros materiais (&quot;Conteúdo do Usuário&quot;). Você é
          responsável por qualquer Conteúdo do Usuário que fornecer.
        </p>
        <p>
          Ao fornecer Conteúdo do Usuário, você concede ao SeriesTrend um
          direito e licença não exclusivos, transferíveis, sublicenciáveis,
          livres de royalties, mundiais para usar, reproduzir, modificar,
          executar, exibir, distribuir e criar trabalhos derivados do seu
          Conteúdo do Usuário em conexão com o Aplicativo.
        </p>
        <p>Você declara e garante que:</p>
        <ul>
          <li>
            Possui ou tem as licenças, direitos, consentimentos e permissões
            necessários para usar e autorizar o SeriesTrend a usar seu
            Conteúdo do Usuário;
          </li>
          <li>
            O Conteúdo do Usuário não viola os direitos de privacidade,
            direitos de publicidade, direitos autorais, direitos contratuais
            ou quaisquer outros direitos de qualquer pessoa.
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="third-party-content" title="7. Conteúdo de Terceiros">
        <p>
          O Aplicativo pode conter links para sites de terceiros, serviços,
          anúncios ou outros conteúdos que não são de propriedade ou
          controlados pelo SeriesTrend. Não endossamos nem assumimos
          qualquer responsabilidade pelo conteúdo, políticas de privacidade
          ou práticas de sites ou serviços de terceiros.
        </p>
      </LegalSection>

      <LegalSection id="warranties" title="8. Isenção de Garantias">
        <p>
          O Aplicativo é fornecido &quot;como está&quot; e &quot;conforme disponível&quot;, sem
          garantias de qualquer tipo, expressas ou implícitas. Não
          garantimos que o Aplicativo funcionará sem interrupções ou estará
          livre de erros, que os defeitos serão corrigidos ou que o
          Aplicativo ou o servidor que o disponibiliza estejam livres de
          vírus ou outros componentes prejudiciais.
        </p>
      </LegalSection>

      <LegalSection id="liability" title="9. Limitação de Responsabilidade">
        <p>
          Em nenhuma circunstância o SeriesTrend, seus diretores,
          funcionários, parceiros, agentes, fornecedores ou afiliados serão
          responsáveis por quaisquer danos indiretos, incidentais,
          especiais, consequenciais ou punitivos, incluindo, sem limitação,
          perda de lucros, dados, uso, boa vontade ou outras perdas
          intangíveis, resultantes de:
        </p>
        <ul>
          <li>
            Seu acesso ou uso ou incapacidade de acessar ou usar o
            Aplicativo;
          </li>
          <li>Qualquer conduta ou conteúdo de terceiros no Aplicativo;</li>
          <li>Conteúdo obtido do Aplicativo;</li>
          <li>
            Acesso não autorizado, uso ou alteração de suas transmissões ou
            conteúdo.
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="indemnity" title="10. Indenização">
        <p>
          Você concorda em defender, indenizar e isentar o SeriesTrend e
          seus licenciadores e licenciados, funcionários, contratados,
          agentes, fornecedores e sucessores de qualquer reclamação, danos,
          obrigações, perdas, responsabilidades, custos ou dívidas e
          despesas (incluindo, mas não limitado a honorários advocatícios)
          decorrentes de:
        </p>
        <ul>
          <li>Seu uso e acesso ao Aplicativo;</li>
          <li>Sua violação destes Termos;</li>
          <li>
            Sua violação de quaisquer direitos de terceiros, incluindo, mas
            não limitado a, direitos autorais, propriedade ou privacidade.
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="termination" title="11. Rescisão">
        <p>
          Podemos encerrar ou suspender sua conta e o acesso ao Aplicativo
          imediatamente, sem aviso prévio ou responsabilidade, por qualquer
          motivo, incluindo, sem limitação, se você violar os Termos.
        </p>
        <p>
          Após a rescisão, seu direito de usar o Aplicativo cessará
          imediatamente. Se você deseja encerrar sua conta, você pode
          simplesmente descontinuar o uso do Aplicativo ou nos notificar.
        </p>
      </LegalSection>

      <LegalSection id="governing-law" title="12. Lei Aplicável">
        <p>
          Estes Termos serão regidos e interpretados de acordo com as leis
          do Brasil, sem consideração aos seus conflitos de princípios
          legais.
        </p>
      </LegalSection>

      <LegalSection id="disputes" title="13. Resolução de Disputas">
        <p>
          Qualquer disputa decorrente ou relacionada a estes Termos será
          resolvida por meio de negociação amigável. Se não for possível
          resolver a disputa amigavelmente, qualquer ação legal deverá ser
          submetida aos tribunais competentes do Brasil.
        </p>
      </LegalSection>

      <LegalSection id="general" title="14. Disposições Gerais">
        <p>
          Se qualquer disposição destes Termos for considerada inválida ou
          inexequível, tal disposição será alterada e interpretada para
          cumprir os objetivos de tal disposição na medida do possível e as
          disposições restantes continuarão em pleno vigor e efeito.
        </p>
        <p>
          Nossa falha em fazer valer qualquer direito ou disposição destes
          Termos não será considerada uma renúncia a tais direitos. A
          renúncia a qualquer direito ou disposição só será efetiva se for
          feita por escrito e assinada por um representante autorizado do
          SeriesTrend.
        </p>
        <p>
          Estes Termos, junto com a{" "}
          <Link href="/privacy-policy">
            Política de Privacidade
          </Link>
          , constituem o acordo completo entre você e o SeriesTrend em
          relação ao Aplicativo e substituem todos os acordos anteriores e
          contemporâneos, sejam escritos ou orais, relativos ao Aplicativo.
        </p>
      </LegalSection>

      <LegalSection id="contact" title="15. Contato">
        <p>
          Se você tiver alguma dúvida sobre estes Termos, entre em contato
          conosco:
        </p>
        <ul className="legal-contact">
          <li>
            <strong>Por e-mail:</strong> marcelo.cae@gmail.com
          </li>
          <li>
            <strong>Pelo formulário de contato:</strong>{" "}
            <Link href="/contato">
              seriestrend.vercel.app/contato
            </Link>
          </li>
        </ul>
      </LegalSection>
    </LegalPage>
  );
}

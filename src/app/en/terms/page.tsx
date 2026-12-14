import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { LegalSection } from "@/components/LegalPage";
import { pageAlternates } from "@/lib/site-seo";

export const metadata: Metadata = {
  alternates: pageAlternates("terms", "en"),
  title: "Terms of Use | SeriesTrend",
  description:
    "Terms of Use for the SeriesTrend app - Rules and conditions for using the service",
};

export default function TermsOfService() {
  return (
    <LegalPage language="en" kind="terms">
      <LegalSection id="acceptance" title="1. Acceptance of Terms">
        <p>
          By downloading, installing, or using the SeriesTrend application
          (&quot;Application&quot;), you agree to be bound by these Terms of Use. If
          you do not agree with any part of these terms, you may not access
          or use our Application.
        </p>
      </LegalSection>

      <LegalSection id="changes" title="2. Changes to Terms">
        <p>
          We reserve the right to modify these terms at any time. Changes
          will take effect immediately upon posting of the updated terms.
          Your continued use of the Application after the posting of changes
          will constitute your acceptance of the revised terms.
        </p>
      </LegalSection>

      <LegalSection id="app-use" title="3. Use of the Application">
        <p>
          SeriesTrend is an application designed to help users track trends
          and information about TV series. By using our Application, you
          agree to:
        </p>
        <ul>
          <li>
            Use the Application only for lawful purposes and in accordance
            with these Terms;
          </li>
          <li>
            Not use the Application in any way that could damage, disable,
            or overload our servers or networks;
          </li>
          <li>
            Not attempt to access any part of the Application through
            unauthorized means;
          </li>
          <li>
            Not use the Application to distribute viruses, malware, or other
            malicious code;
          </li>
          <li>Not collect or harvest user data without consent;</li>
          <li>Follow all applicable laws when using the Application.</li>
        </ul>
      </LegalSection>

      <LegalSection id="account" title="4. Account Creation">
        <p>
          Some features of the Application may require you to create an
          account. By creating an account, you agree to:
        </p>
        <ul>
          <li>Provide accurate, current, and complete information;</li>
          <li>Maintain and update your information as needed;</li>
          <li>
            Be responsible for maintaining the confidentiality of your
            password and restricting access to your account;
          </li>
          <li>
            Be responsible for all activities that occur under your account;
          </li>
          <li>
            Notify us immediately of any unauthorized use of your account.
          </li>
        </ul>
        <p>
          If you choose to authenticate or connect your Trakt.tv account to
          the Application, certain social and community features of
          SeriesTrend may depend on identifying that account with the
          Application&apos;s official community on Trakt.tv.
        </p>
        <p>
          To enable such features, upon completion of the authentication or
          connection of your Trakt.tv account, SeriesTrend may automatically
          follow the official <strong>@SeriesTrend</strong> account on
          Trakt.tv on your behalf.
        </p>
        <p>
          You may unfollow the official <strong>@SeriesTrend</strong>{" "}
          account at any time directly on Trakt.tv. However, removing this
          connection may limit, disable, or otherwise affect social,
          community, or network features of the Application that depend on
          such identification.
        </p>
      </LegalSection>

      <LegalSection id="intellectual-property" title="5. Intellectual Property">
        <p>
          The Application and all of its content, features, and
          functionality (including but not limited to text, graphics, logos,
          design, software, and code) are owned by SeriesTrend and protected
          by national and international intellectual property laws.
        </p>
        <p>You are not authorized to:</p>
        <ul>
          <li>
            Modify, disassemble, decompile, or reverse engineer the
            Application;
          </li>
          <li>
            Remove copyright notices, trademarks, or other proprietary
            notices;
          </li>
          <li>
            Use the content of the Application for commercial purposes
            without prior written authorization;
          </li>
          <li>
            Assign, sublicense, or transfer your rights under these Terms.
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="user-content" title="6. User Content">
        <p>
          The Application may allow you to post, link, store, share, or
          otherwise make available certain information, text, graphics,
          videos, or other materials (&quot;User Content&quot;). You are responsible
          for any User Content you provide.
        </p>
        <p>
          By providing User Content, you grant SeriesTrend a non-exclusive,
          transferable, sub-licensable, royalty-free, worldwide right and
          license to use, reproduce, modify, perform, display, distribute,
          and create derivative works from your User Content in connection
          with the Application.
        </p>
        <p>You represent and warrant that:</p>
        <ul>
          <li>
            You own or have the necessary licenses, rights, consents, and
            permissions to use and authorize SeriesTrend to use your User
            Content;
          </li>
          <li>
            The User Content does not violate the privacy rights, publicity
            rights, copyrights, contractual rights, or any other rights of
            any person.
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="third-party-content" title="7. Third-Party Content">
        <p>
          The Application may contain links to third-party websites,
          services, advertisements, or other content that are not owned or
          controlled by SeriesTrend. We do not endorse or assume any
          responsibility for the content, privacy policies, or practices of
          any third-party websites or services.
        </p>
      </LegalSection>

      <LegalSection id="warranties" title="8. Disclaimer of Warranties">
        <p>
          The Application is provided &quot;as is&quot; and &quot;as available,&quot; without
          warranties of any kind, express or implied. We do not guarantee
          that the Application will function without interruption or be
          error-free, that defects will be corrected, or that the
          Application or the server making it available are free of viruses
          or other harmful components.
        </p>
      </LegalSection>

      <LegalSection id="liability" title="9. Limitation of Liability">
        <p>
          In no event shall SeriesTrend, its directors, employees, partners,
          agents, suppliers, or affiliates be liable for any indirect,
          incidental, special, consequential, or punitive damages, including
          without limitation, loss of profits, data, use, goodwill, or other
          intangible losses, resulting from:
        </p>
        <ul>
          <li>
            Your access to or use of or inability to access or use the
            Application;
          </li>
          <li>
            Any conduct or content of any third party on the Application;
          </li>
          <li>Any content obtained from the Application;</li>
          <li>
            Unauthorized access, use, or alteration of your transmissions or
            content.
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="indemnity" title="10. Indemnification">
        <p>
          You agree to defend, indemnify, and hold harmless SeriesTrend and
          its licensors, licensees, employees, contractors, agents,
          suppliers, and successors from any claims, damages, obligations,
          losses, liabilities, costs, debts, and expenses (including but
          not limited to attorneys’ fees) arising from any of the following.
        </p>
        <ul>
          <li>Your use of and access to the Application.</li>
          <li>Your violation of these Terms.</li>
          <li>
            Your violation of any third-party rights, including but not
            limited to copyrights, property rights, or privacy rights.
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="termination" title="11. Termination">
        <p>
          We may terminate or suspend your account and access to the
          Application immediately, without prior notice or liability, for
          any reason, including, without limitation, if you breach the
          Terms.
        </p>
        <p>
          Upon termination, your right to use the Application will cease
          immediately. If you wish to terminate your account, you may simply
          discontinue using the Application or notify us.
        </p>
      </LegalSection>

      <LegalSection id="governing-law" title="12. Applicable Law">
        <p>
          These Terms are governed by and interpreted in accordance with the
          laws of Brazil, without regard to its conflict of laws rules.
        </p>
      </LegalSection>

      <LegalSection id="disputes" title="13. Dispute Resolution">
        <p>
          Any dispute arising out of or relating to these Terms will be
          resolved through amicable negotiations. If the dispute cannot be
          resolved amicably, any legal action must be brought before the
          courts of competent jurisdiction in Brazil.
        </p>
      </LegalSection>

      <LegalSection id="general" title="14. General Provisions">
        <p>
          If any provision of these Terms is found to be invalid or
          unenforceable, it will be modified and interpreted to achieve its
          purpose to the extent possible. All other provisions will
          remain in full force and effect.
        </p>
        <p>
          Our failure to enforce any right or provision of these Terms will
          not constitute a waiver of that right or provision. A waiver of
          any right or provision is effective only if it is in writing and
          signed by an authorized representative of SeriesTrend.
        </p>
        <p>
          These Terms, together with the{" "}
          <Link href="/en/privacy-policy">
            Privacy Policy
          </Link>
          , constitute the entire agreement between you and SeriesTrend
          regarding the Application and supersede all prior and
          contemporaneous agreements, whether written or oral, concerning
          the Application.
        </p>
      </LegalSection>

      <LegalSection id="contact" title="15. Contact Us">
        <p>
          If you have any questions about these Terms, you can reach us by
          email or through our contact form.
        </p>
        <ul className="legal-contact">
          <li>
            <a href="mailto:marcelo.cae@gmail.com">
              marcelo.cae@gmail.com
            </a>
          </li>
          <li>
            <Link href="/en/contact">
              Contact form
            </Link>
          </li>
        </ul>
      </LegalSection>
    </LegalPage>
  );
}

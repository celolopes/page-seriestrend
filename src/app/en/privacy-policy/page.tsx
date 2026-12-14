import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { LegalSection } from "@/components/LegalPage";
import { pageAlternates } from "@/lib/site-seo";

export const metadata: Metadata = {
  alternates: pageAlternates("privacy", "en"),
  title: "Privacy Policy | SeriesTrend",
  description:
    "SeriesTrend application Privacy Policy - How we handle your data and personal information",
};

export default function PrivacyPolicy() {
  return (
    <LegalPage language="en" kind="privacy">
      <LegalSection id="introduction" title="Introduction">
        <p>
          SeriesTrend (&quot;us&quot;, &quot;we&quot;, or &quot;our&quot;) is committed to protecting the
          privacy of SeriesTrend application (&quot;App&quot;) users. This Privacy
          Policy explains how we collect, use, disclose, and safeguard your
          information when you use our App.
        </p>
        <p>
          By using SeriesTrend, you agree to the collection and use of
          information in accordance with this policy. The personal
          information we collect is used only to provide and improve the
          App. We will not use or share your information with anyone except
          as described in this Privacy Policy.
        </p>
      </LegalSection>

      <LegalSection id="collection" title="Information We Collect">
        <p>
          To improve your experience with the App, we may collect the
          following types of information, among others.
        </p>
        <h3>Account Information</h3>
        <p>
          When you create an account in SeriesTrend, we may request
          information such as username, email address, and password. This
          information is used to create and manage your account,
          authenticate your access, and personalize your experience in the
          App.
        </p>
        <h3>Usage Information</h3>
        <p>
          We collect information about how you use the App, including series
          you follow, content preferences, interactions with other users,
          and features you use. This information helps us personalize your
          experience and improve our services.
        </p>
        <h3>Device Information</h3>
        <p>
          We may collect information about the device you use to access the
          App, including hardware model, operating system, unique device
          identifiers, and mobile network information. This information is
          used to improve App performance and troubleshoot technical issues.
        </p>
        <h3>Location Data</h3>
        <p>
          With your permission, we may collect and process information about
          your approximate location. This information is used to provide
          location-based features and improve the relevance of content
          displayed.
        </p>
      </LegalSection>

      <LegalSection id="google-drive-backup" title="Mood log backup in Google Drive (Android)">
        <p>
          On Android, users with Premium can authorize SeriesTrend to use
          Google Drive to back up and restore their mood logs. Google
          stores the copies in the private SeriesTrend app data folder in the
          Google Account you authorized. The <code>drive.appdata</code>{" "}
          permission gives SeriesTrend access only to that folder, which
          is hidden from the regular Drive file list.
        </p>
        <p>
          The backup may include moods and their intensity, series and episode
          identifiers and titles, dates, categories you select for who you
          were with and where you were, tags, and notes. The location field
          uses selected categories and does not collect GPS coordinates.
          The copy may also include the source platform, the backup
          version, and a reference to the associated Trakt account,
          where applicable.
        </p>
        <p>
          After you grant access, the app schedules automatic backup updates
          when you save changes to your logs. When the feature starts,
          the app can restore your logs automatically. It tries the most
          recent historical version and, if it is unavailable, tries the
          current copy.
        </p>
        <h3>Backup retention</h3>
        <p>
          SeriesTrend saves the current backup and tries to keep the 10
          most recent versions in its history. Cleanup can fail and leave
          additional versions in Drive. The app sets no expiration period
          for the copies.
        </p>
        <p>
          Signing out or clearing data on your device does not delete copies
          in Drive. Logs deleted on the device may remain in earlier
          versions and reappear when you restore a backup.
        </p>
        <h3>How to delete backups or revoke access</h3>
        <p>
          To delete the copies, open Google Drive in a browser with the
          same Google Account. In <strong>Settings</strong>, open{" "}
          <strong>Manage apps</strong> and choose the option to delete
          SeriesTrend’s hidden app data. After deletion, those copies are
          no longer available to restore. See{" "}
          <a href="https://support.google.com/drive/answer/6374270?hl=en">
            Google Drive Help
          </a>
          .
        </p>
        <p>
          You can revoke access in your{" "}
          <a href="https://myaccount.google.com/connections">
            Google Account connections
          </a>
          . This stops SeriesTrend from accessing Drive. To remove copies
          already stored there, use Drive’s deletion control. If access
          remains active after deletion, SeriesTrend may create a new
          backup.
        </p>
      </LegalSection>

      <LegalSection id="use" title="How We Use Your Information">
        <p>
          The information we collect is used for the following purposes:
        </p>
        <ul>
          <li>
            To provide, maintain, and improve the App and its features;
          </li>
          <li>
            To personalize your experience based on your preferences and
            interactions;
          </li>
          <li>To develop new features, products, and services;</li>
          <li>
            To communicate with you about updates, special offers, and
            relevant information;
          </li>
          <li>
            To analyze usage trends and effectiveness of App features;
          </li>
          <li>
            To detect, prevent, and address technical and security issues;
          </li>
          <li>To comply with legal and regulatory obligations.</li>
        </ul>
      </LegalSection>

      <LegalSection id="sharing" title="Sharing and Disclosure of Information">
        <p>
          We do not sell or rent your personal information to third parties.
          We may share your information in the following circumstances:
        </p>
        <h3>Service Providers</h3>
        <p>
          We may share your information with third-party companies and
          individuals that help us provide, maintain, and improve the App,
          such as providers of hosting, data analysis, and customer support.
          These partners are subject to contractual obligations of
          confidentiality and security.
        </p>
        <h3>Legal Requirements</h3>
        <p>
          We may disclose your information if required by law, regulation,
          legal process, or governmental request.
        </p>
        <h3>Protection of Rights</h3>
        <p>
          We may disclose information to protect our rights, property, or
          safety, as well as those of our users or others.
        </p>
        <h3>Business Transfers</h3>
        <p>
          If we are involved in a merger, acquisition, or sale of assets,
          your information may be transferred as part of that process. We
          will notify you of any change in ownership or use of your personal
          information.
        </p>
      </LegalSection>

      <LegalSection id="security" title="Data Security">
        <p>
          The security of your information is important to us. We implement
          technical, administrative, and physical measures designed to
          protect your information from unauthorized access, loss, misuse,
          or alteration. However, no method of transmission over the
          Internet or method of electronic storage is 100% secure.
          Therefore, while we strive to protect your personal information,
          we cannot guarantee its absolute security.
        </p>
      </LegalSection>

      <LegalSection id="advertising" title="Advertising and Analytics">
        <p>
          We may use third-party services for advertising and data analysis,
          such as Google Analytics and advertising tools. These services may
          collect information sent by your device, including pages visited
          and interactions within the App. To learn how Google collects
          and processes data, see{" "}
          <a
            href="https://policies.google.com/privacy"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google’s Privacy Policy
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection id="children" title="Children&apos;s Privacy">
        <p>
          Our App is not directed at anyone under 13 years of age. We
          do not intentionally collect personally identifiable information from
          children under 13. If you are a parent or guardian and know that
          your child has provided us with personal information, please
          contact us so we can take necessary action.
        </p>
      </LegalSection>

      <LegalSection id="rights" title="Your Rights and Choices">
        <p>
          You have rights regarding your personal information, including:
        </p>
        <ul>
          <li>
            Accessing, correcting, or deleting your personal information;
          </li>
          <li>Withdrawing your consent at any time;</li>
          <li>Opting out of marketing communications;</li>
          <li>Requesting restriction of processing of your information;</li>
          <li>Requesting data portability.</li>
        </ul>
        <p>
          To exercise these rights, please contact us using the information
          below. To manage your copies in Drive, see the{" "}
          <a href="#google-drive-backup">
            backup instructions
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection id="changes" title="Changes to This Privacy Policy">
        <p>
          We may update our Privacy Policy from time to time. We will notify
          you of any changes by posting the new Privacy Policy on this page
          and, if the changes are significant, we will provide a more
          prominent notice (such as an email or an in-App notification).
        </p>
        <p>
          We recommend that you review this Privacy Policy periodically for
          any changes. Changes to this Privacy Policy are effective when
          posted on this page.
        </p>
      </LegalSection>

      <LegalSection id="contact" title="Contact">
        <p>
          If you have any questions about this Privacy Policy, please
          contact us:
        </p>
        <ul className="legal-contact">
          <li>
            <strong>By email:</strong> marcelo.cae@gmail.com
          </li>
          <li>
            <strong>By contact form:</strong>{" "}
            <Link href="/en/contact">
              Open the contact form
            </Link>
          </li>
        </ul>
      </LegalSection>
    </LegalPage>
  );
}

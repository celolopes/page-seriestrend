import React from "react";
import { pageAlternates } from "@/lib/site-seo";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  alternates: pageAlternates("terms", "zh-Hant"),
  title: "使用條款 | SeriesTrend",
  description: "SeriesTrend 應用程式使用條款 - 服務使用規則與條件",
};

const LAST_UPDATED = "2026/04/08";

export default function TermsOfService() {
  return (
    <main lang="zh-Hant" className="pt-28 pb-16 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto bg-white shadow-sm p-8 rounded-lg text-gray-800">
          <Link
            href="/zh"
            className="text-accent hover:underline mb-8 inline-block"
          >
            ← 返回主頁
          </Link>

          <h1 className="text-3xl md:text-4xl font-bold mb-8 text-center">
            <span className="text-accent">SeriesTrend</span> 使用條款
          </h1>

          <div className="prose prose-lg max-w-none">
            <p className="text-gray-500 mb-8 text-center">
              最後更新：{LAST_UPDATED}
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">1. 接受條款</h2>
            <p>
              下載、安裝或使用 SeriesTrend 應用程式（以下簡稱「本 App」），即表示您同意受本使用條款約束。如果您不同意本條款的任何部分，便不得存取或使用本 App。
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">2. 條款變更</h2>
            <p>
              我們保留隨時修改本條款的權利。變更自更新後的條款發布時立即生效。若您在變更發布後繼續使用本 App，即表示您接受修訂後的條款。
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">3. 使用本 App</h2>
            <p>
              SeriesTrend 旨在協助用戶掌握電視影集的熱門趨勢及相關資訊。使用本 App 即表示您同意遵守下列規定。
            </p>
            <ul className="list-disc pl-5 mt-2 mb-4 space-y-2">
              <li>僅為合法目的並依照本條款使用本 App。</li>
              <li>不得以任何可能損壞我們的伺服器或網路、使其無法運作或負載過重的方式使用本 App。</li>
              <li>不得嘗試以未經授權的方式存取本 App 的任何部分。</li>
              <li>不得利用本 App 散布病毒、惡意軟體或其他惡意程式碼。</li>
              <li>未經用戶同意，不得收集或擷取其資料。</li>
              <li>使用本 App 時應遵守所有適用法律。</li>
            </ul>

            <h2 className="text-2xl font-semibold mt-8 mb-4">4. 建立帳戶</h2>
            <p>
              您可能需要建立帳戶才能使用本 App 的某些功能。建立帳戶即表示您同意履行下列義務。
            </p>
            <ul className="list-disc pl-5 mt-2 mb-4 space-y-2">
              <li>提供正確、最新且完整的資訊。</li>
              <li>視需要維護及更新您的資訊。</li>
              <li>負責妥善保管您的密碼並對其保密，且須限制他人存取您的帳戶。</li>
              <li>對透過您的帳戶進行的所有活動負責。</li>
              <li>若您的帳戶遭未經授權使用，應立即通知我們。</li>
            </ul>
            <p>
              如果您選擇驗證 Trakt.tv 帳戶或將該帳戶連結至本 App，SeriesTrend 的某些社交和社群功能可能需要先確認該帳戶與本 App 在 Trakt.tv 上的官方社群之間的關聯，才能運作。
            </p>
            <p>
              為了提供這些功能，在您完成 Trakt.tv 帳戶驗證或連結後，SeriesTrend 可能會自動代表您在 Trakt.tv 上追蹤官方帳戶{" "}
              <strong>@SeriesTrend</strong>。
            </p>
            <p>
              您隨時可以直接在 Trakt.tv 上取消追蹤官方帳戶{" "}
              <strong>@SeriesTrend</strong>。不過，解除這項關聯可能會限制、停用或以其他方式影響本 App 中需要確認這項關聯才能運作的社交、社群或網路功能。
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">5. 智慧財產權</h2>
            <p>
              本 App 及其所有內容、資源和功能（包括但不限於文字、圖形、標誌、設計、軟體及程式碼）均為 SeriesTrend 所有，並受國內及國際智慧財產權法律保護。
            </p>
            <p>您無權進行下列行為。</p>
            <ul className="list-disc pl-5 mt-2 mb-4 space-y-2">
              <li>修改本 App，或對其進行反組譯、反編譯或逆向工程。</li>
              <li>移除著作權聲明、註冊商標或其他權利聲明。</li>
              <li>未經事先書面授權，將本 App 的內容用於商業目的。</li>
              <li>將您依本條款享有的權利讓與、再授權或移轉給他人。</li>
            </ul>

            <h2 className="text-2xl font-semibold mt-8 mb-4">6. 用戶內容</h2>
            <p>
              本 App 可能允許您發布、連結、儲存、分享或提供某些資訊、文字、圖形、影片或其他素材（以下簡稱「用戶內容」）。您須對自己提供的所有用戶內容負責。
            </p>
            <p>
              您提供用戶內容時，即授予 SeriesTrend 非專屬、可移轉、可再授權、免權利金且適用於全球的權利及授權，使 SeriesTrend 得在與本 App 相關的範圍內使用、重製、修改、演出、展示及散布您的用戶內容，並據此創作衍生著作。
            </p>
            <p>您就下列事項作出聲明並提供保證。</p>
            <ul className="list-disc pl-5 mt-2 mb-4 space-y-2">
              <li>
                您擁有該用戶內容，或已取得使用該內容及授權 SeriesTrend 使用該內容所需的授權、權利、同意及許可。
              </li>
              <li>
                用戶內容未侵犯任何人的隱私權、人格特徵的商業利用權、著作權、契約上的權利或其他任何權利。
              </li>
            </ul>

            <h2 className="text-2xl font-semibold mt-8 mb-4">7. 第三方內容</h2>
            <p>
              本 App 可能含有指向第三方網站、服務、廣告或其他內容的連結。這些網站、服務、廣告或內容並非由 SeriesTrend 擁有或控制。我們不為第三方網站或服務的內容、隱私政策或做法背書，也不對其承擔任何責任。
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">8. 不提供擔保</h2>
            <p>
              本 App 按「現狀」及「可用狀態」提供，不附帶任何明示或默示的擔保。我們不保證本 App 的運作不會中斷或發生錯誤，也不保證缺陷會獲得修正，或本 App 及提供本 App 的伺服器不含病毒或其他有害元件。
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">9. 責任限制</h2>
            <p>
              在任何情況下，SeriesTrend 及其董事、員工、合作夥伴、代理人、供應商或關係企業均不對下列情形所造成的任何間接、附帶、特殊、衍生性或懲罰性損害負責。這些損害包括但不限於利潤、資料、使用利益或商譽的損失，以及其他無形損失。
            </p>
            <ul className="list-disc pl-5 mt-2 mb-4 space-y-2">
              <li>您存取或使用本 App，或無法存取或使用本 App。</li>
              <li>第三方在本 App 中的任何行為或提供的任何內容。</li>
              <li>從本 App 取得的內容。</li>
              <li>您的傳輸資料或內容遭未經授權的存取、使用或變更。</li>
            </ul>

            <h2 className="text-2xl font-semibold mt-8 mb-4">10. 賠償</h2>
            <p>
              對於因下列情形所產生的任何索賠、損害、義務、損失、責任、成本、債務或費用（包括但不限於律師費），您同意為 SeriesTrend 及其授權人、被授權人、員工、承包商、代理人、供應商和繼受人進行抗辯，向其作出賠償並使其免受損害。
            </p>
            <ul className="list-disc pl-5 mt-2 mb-4 space-y-2">
              <li>您使用及存取本 App。</li>
              <li>您違反本條款。</li>
              <li>您侵犯第三方的任何權利，包括但不限於著作權、財產權或隱私權。</li>
            </ul>

            <h2 className="text-2xl font-semibold mt-8 mb-4">11. 終止</h2>
            <p>
              我們得基於任何理由（包括但不限於您違反本條款）立即終止或暫停您的帳戶及您存取本 App 的權限，無須事先通知，亦無須承擔任何責任。
            </p>
            <p>
              終止後，您使用本 App 的權利將立即失效。若您希望關閉帳戶，只需停止使用本 App 或通知我們即可。
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">12. 準據法</h2>
            <p>
              本條款以巴西法律為準據法，並依巴西法律解釋，不適用其法律衝突規則。
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">13. 爭議解決</h2>
            <p>
              因本條款引起或與本條款有關的任何爭議，均應透過友好協商解決。如無法透過友好協商解決，任何訴訟均須向巴西有管轄權的法院提起。
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">14. 一般規定</h2>
            <p>
              若本條款的任何規定被認定為無效或無法執行，應修改並解釋該規定，以盡可能實現其目的。其餘規定仍具有完全的效力。
            </p>
            <p>
              我們未行使本條款所賦予的任何權利或未要求履行任何規定，不視為放棄相關權利。放棄任何權利或條款規定，須以書面作成並由 SeriesTrend 的授權代表簽署，方為有效。
            </p>
            <p>
              本條款與
              <Link
                href="/zh/privacy-policy"
                className="text-accent hover:underline"
              >
                隱私政策
              </Link>
              共同構成您與 SeriesTrend 就本 App 所達成的完整協議，並取代雙方先前或同時就本 App 所達成的所有書面或口頭協議。
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">15. 聯絡我們</h2>
            <p>如果您對本條款有任何疑問，歡迎透過下列方式與我們聯絡。</p>
            <ul className="list-none mt-2 mb-4 space-y-2">
              <li>
                <strong>電子郵件</strong> marcelo.cae@gmail.com
              </li>
              <li>
                <Link href="/zh/contact" className="text-accent hover:underline">
                  聯絡表單
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}

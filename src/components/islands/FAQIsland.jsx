import React from "react";

const items = [
  ["プログラミング知識がなくても運用できますか？", "はい。すべてノーコードの管理画面で操作可能です。質問項目の追加、計算式の編集、配信文の修正など、Excelが扱えるレベルの方であれば問題なく運用いただけます。導入時には専任スタッフが操作研修も実施します。"],
  ["既存の公式LINEアカウントでも使えますか？", "はい。LINE公式アカウント（旧LINE@含む）をお持ちであれば、API連携することで既存アカウントにそのまま機能を追加できます。新規にアカウントを開設される場合は開設サポートも承ります。"],
  ["シミュレーションの計算基準はどこまでカスタマイズできますか？", "係数・税率・条件分岐に至るまで、すべて管理画面から編集可能です。事務所独自の算出基準や、地域・取扱領域に応じたシナリオを自由に設計いただけます。複数シナリオの並行運用にも対応しています。"],
  ["料金プランを教えてください。", "業種・規模・必要な機能によってご提案内容が異なるため、料金は個別お見積もりとなります。初期費用0円から導入可能なプランもご用意しています。詳細はお問い合わせください。"],
  ["解約はいつでも可能ですか？", "月額プランは1ヶ月単位、年額プランは契約期間満了をもってご解約いただけます。違約金や解約手数料は一切発生しません。データのエクスポートもいつでも可能です。"],
];

function getInitialOpen(initialOpen) {
  if (initialOpen === "all") return items.map((_, index) => index);
  if (initialOpen === "first") return [0];
  return [];
}

export default function FAQIsland({ initialOpen = "none" }) {
  const [open, setOpen] = React.useState(() => getInitialOpen(initialOpen));
  const toggle = (index) => {
    setOpen((current) => (
      current.includes(index) ? current.filter((item) => item !== index) : [...current, index]
    ));
  };

  return (
    <section className="sec" id="faq">
      <div className="container">
        <div className="sec__head">
          <div className="sec__eyebrow">FAQ</div>
          <h2 className="sec__title"><em>よくあるご質問</em></h2>
          <p className="sec__lead">導入前のご不安や疑問にお答えします。記載のない内容はお問い合わせください。</p>
        </div>
        <div className="faq__list">
          {items.map(([question, answer], index) => (
            <div className={`faq-item ${open.includes(index) ? "is-open" : ""}`} key={question}>
              <button className="faq-item__q" onClick={() => toggle(index)} type="button">
                <span className="faq-item__mark">Q</span>
                <span>{question}</span>
                <span className="faq-item__chev">▾</span>
              </button>
              <div className="faq-item__a">
                <div className="faq-item__a-inner">
                  <span className="faq-item__a-mark">A</span>
                  <span className="faq-item__a-text">{answer}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { StructureCard } from "@/components/structure-card"
import { ProcessFlow } from "@/components/process-flow"

export default function Page() {
  const sections = [
    {
      number: 1,
      title: "釐清決策",
      subtitle: "怎麼做有效決策",
      description:
        "說明服務或經驗中遇到的主要困境與決策情境。分享在有限時間或資源下，如何做出具判斷力的選擇。可舉實例說明個案、團隊或自己面臨的關鍵抉擇點。",
      color: "blue",
      icon: "🟦",
    },
    {
      number: 2,
      title: "問題評估",
      subtitle: "評估哪些事",
      description:
        "描述在分析問題時，關注了哪些面向與指標。分享如何辨識問題核心、排定優先順序。可延伸說明不同利害關係人（如個案、社工、家庭）之觀點差異。",
      color: "orange",
      icon: "🟧",
    },
    {
      number: 3,
      title: "能力強化",
      subtitle: "要有哪些知能",
      description:
        "反思在過程中發現的知識與能力需求。分享專業方法、工具、或跨領域合作帶來的幫助。強調學習與成長歷程，讓讀者從中獲得啟發。",
      color: "green",
      icon: "🟩",
    },
    {
      number: 4,
      title: "內容整理",
      subtitle: "讓文章易閱讀、易實踐",
      description:
        "以清楚段落與重點式文字呈現內容。善用小標題、列表或案例摘要，讓讀者易於吸收。若能以結語呼應開頭問題，將更具說服力與流暢度。",
      color: "purple",
      icon: "🟪",
    },
  ]

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {/* 標題區 */}
        <div className="mb-16 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">建議文章架構</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            從釐清現況到行動整合，建議加入四個要點引導您的讀者更容易閱讀文章
          </p>
        </div>

        {/* 流程可視化 */}
        <ProcessFlow steps={sections.length} />

        {/* 四欄卡片網格 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {sections.map((section) => (
            <StructureCard key={section.number} section={section} />
          ))}
        </div>
      </div>
    </main>
  )
}

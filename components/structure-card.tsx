"use client"

import { motion } from "framer-motion"

interface Section {
  number: number
  title: string
  subtitle: string
  description: string
  color: string
  icon: string
}

interface StructureCardProps {
  section: Section
}

const colorClasses = {
  blue: {
    bg: "bg-blue-50 dark:bg-blue-950",
    border: "border-blue-200 dark:border-blue-800",
    badge: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200",
    title: "text-blue-900 dark:text-blue-100",
    accent: "bg-blue-500",
  },
  orange: {
    bg: "bg-orange-50 dark:bg-orange-950",
    border: "border-orange-200 dark:border-orange-800",
    badge: "bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-200",
    title: "text-orange-900 dark:text-orange-100",
    accent: "bg-orange-500",
  },
  green: {
    bg: "bg-green-50 dark:bg-green-950",
    border: "border-green-200 dark:border-green-800",
    badge: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-200",
    title: "text-green-900 dark:text-green-100",
    accent: "bg-green-500",
  },
  purple: {
    bg: "bg-purple-50 dark:bg-purple-950",
    border: "border-purple-200 dark:border-purple-800",
    badge: "bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-200",
    title: "text-purple-900 dark:text-purple-100",
    accent: "bg-purple-500",
  },
}

export function StructureCard({ section }: StructureCardProps) {
  const colors = colorClasses[section.color as keyof typeof colorClasses]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: section.number * 0.1 }}
      viewport={{ once: true }}
      className={`group relative rounded-xl border-2 ${colors.border} ${colors.bg} p-6 transition-all duration-300 hover:shadow-lg hover:scale-105`}
    >
      {/* 頂部裝飾 */}
      <div
        className={`absolute top-0 right-0 w-24 h-24 ${colors.accent} opacity-5 rounded-full -mr-12 -mt-12 group-hover:opacity-10 transition-opacity`}
      />

      {/* 步驟編號 */}
      <div className="flex items-center gap-3 mb-4">
        <div className={`flex items-center justify-center w-10 h-10 rounded-full ${colors.badge} font-bold text-lg`}>
          {section.number}
        </div>
        <div className="text-3xl">{section.icon}</div>
      </div>

      {/* 標題 */}
      <h3 className={`text-2xl font-bold ${colors.title} mb-1`}>{section.title}</h3>

      {/* 副標題 */}
      <p className="text-sm font-semibold text-muted-foreground mb-4 leading-relaxed">{section.subtitle}</p>

      {/* 分隔線 */}
      <div className={`h-1 w-12 ${colors.accent} rounded-full mb-4 opacity-30`} />

      {/* 內容描述 */}
      <div className="space-y-3">
        <p className="text-sm leading-relaxed text-foreground">{section.description}</p>
      </div>
    </motion.div>
  )
}

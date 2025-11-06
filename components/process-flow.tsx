"use client"

import { motion } from "framer-motion"

interface ProcessFlowProps {
  steps: number
}

export function ProcessFlow({ steps }: ProcessFlowProps) {
  return (
    <div className="flex items-center justify-center gap-2 md:gap-4 overflow-x-auto pb-4">
      {Array.from({ length: steps }).map((_, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, delay: index * 0.1 }}
          viewport={{ once: true }}
          className="flex items-center"
        >
          {/* 步驟圓圈 */}
          <div className="flex flex-col items-center">
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-white font-bold text-lg shadow-lg"
            >
              {index + 1}
            </motion.div>
            <div className="text-xs font-semibold text-muted-foreground mt-2 whitespace-nowrap">
              {["決策", "評估", "強化", "整理"][index]}
            </div>
          </div>

          {/* 連接線 */}
          {index < steps - 1 && (
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              transition={{ duration: 0.5, delay: (index + 1) * 0.1 }}
              viewport={{ once: true }}
              className="h-1 bg-gradient-to-r from-primary to-muted md:w-12 w-6 origin-left mx-2"
            />
          )}
        </motion.div>
      ))}
    </div>
  )
}

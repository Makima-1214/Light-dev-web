"use server"

import fs from "fs/promises"
import path from "path"

const DATA_PATH = path.join(process.cwd(), "lib", "components-data.ts")
const CODES_PATH = path.join(process.cwd(), "lib", "component-codes.ts")

export async function getComponents() {
  try {
    const dataContent = await fs.readFile(DATA_PATH, "utf-8")
    // Simple extraction of the COMPONENT_GROUPS array
    // In a real app, this would be a database call
    return { success: true, data: dataContent }
  } catch (error) {
    return { success: false, error: String(error) }
  }
}

export async function addComponent(formData: {
  id: string
  label: string
  group: string
  stack: string
  usage: string
  code: string
}) {
  try {
    // 1. Update component-codes.ts
    let codesContent = await fs.readFile(CODES_PATH, "utf-8")
    
    // Escape backticks in the code to prevent breaking the template literal
    const escapedCode = formData.code.replace(/`/g, "\\`").replace(/\${/g, "\\${")
    const newCodeEntry = `  ${formData.id}: \\\`${escapedCode}\\\`,`
    
    // Check if ID already exists
    const existingEntryRegex = new RegExp(`^\\s+${formData.id}: \\\`[\\s\\S]*?\\\`,`, "m")
    
    if (existingEntryRegex.test(codesContent)) {
       // Replace existing
       codesContent = codesContent.replace(existingEntryRegex, `  ${newCodeEntry}`)
    } else {
       // Append to the codes object (assuming it's at the top)
       // We'll insert it before the closing bracket of the codes object
       const codesEndIndex = codesContent.indexOf("}\n\n// ─── shadcn/ui")
       if (codesEndIndex !== -1) {
         codesContent = codesContent.slice(0, codesEndIndex) + `\n${newCodeEntry}\n` + codesContent.slice(codesEndIndex)
       } else {
         // Fallback: insert before the last closing bracket of the first object
         const firstClosingBracket = codesContent.indexOf("}")
         codesContent = codesContent.slice(0, firstClosingBracket) + `\n${newCodeEntry}\n` + codesContent.slice(firstClosingBracket)
       }
    }
    
    await fs.writeFile(CODES_PATH, codesContent)

    // 2. Update components-data.ts
    let dataContent = await fs.readFile(DATA_PATH, "utf-8")
    
    const stackArray = formData.stack.split(",").map(s => s.trim()).filter(Boolean)
    const newItem = {
      id: formData.id,
      label: formData.label,
      stack: stackArray,
      usage: formData.usage
    }

    // Check if item already exists in data
    if (!dataContent.includes(`id: "${formData.id}"`)) {
       // Find the group
       const groupIndex = dataContent.indexOf(`label: "${formData.group}"`)
       if (groupIndex !== -1) {
         const itemsStartIndex = dataContent.indexOf("items: [", groupIndex)
         if (itemsStartIndex !== -1) {
            const insertionPoint = itemsStartIndex + "items: [".length
            const itemString = `\n      { id: "${newItem.id}", label: "${newItem.label}", stack: ${JSON.stringify(newItem.stack)}, usage: "${newItem.usage}" },`
            dataContent = dataContent.slice(0, insertionPoint) + itemString + dataContent.slice(insertionPoint)
         }
       }
    } else {
      // Logic to update existing item
      const itemRegex = new RegExp(`\\{\\s+id: "${formData.id}",[\\s\\S]*?\\},`, "g")
      const newItemString = `{ id: "${newItem.id}", label: "${newItem.label}", stack: ${JSON.stringify(newItem.stack)}, usage: "${newItem.usage}" },`
      dataContent = dataContent.replace(itemRegex, newItemString)
    }

    await fs.writeFile(DATA_PATH, dataContent)

    return { success: true }
  } catch (error) {
    console.error("Error adding component:", error)
    return { success: false, error: String(error) }
  }
}

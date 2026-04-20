"use client"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export function AccordionSingle() {
  return (
    <Accordion type="single" collapsible className="w-full max-w-md">
      <AccordionItem value="item-1">
        <AccordionTrigger>Is it accessible?</AccordionTrigger>
        <AccordionContent>Yes. It adheres to the WAI-ARIA design pattern.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>Is it styled?</AccordionTrigger>
        <AccordionContent>Yes. It comes with default styles that match the other components.</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}

export function AccordionMultiple() {
  return (
    <Accordion type="multiple" className="w-full max-w-md">
      <AccordionItem value="item-1">
        <AccordionTrigger>Is it accessible?</AccordionTrigger>
        <AccordionContent>Yes. It adheres to the WAI-ARIA design pattern.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>Is it styled?</AccordionTrigger>
        <AccordionContent>Yes. It comes with default styles that match the other components.</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}

export function PreviewAccordion() {
  return (
    <div className="space-y-8 w-full max-w-md">
      <div className="space-y-2">
        <h4 className="text-sm font-medium text-muted-foreground">Single</h4>
        <AccordionSingle />
      </div>
      <div className="space-y-2">
        <h4 className="text-sm font-medium text-muted-foreground">Multiple</h4>
        <AccordionMultiple />
      </div>
    </div>
  )
}

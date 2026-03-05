"use client"

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"

export default function ContentStudioPage() {
  return (
    <div className="space-y-6">
      <Tabs defaultValue="instagram">
        <TabsList>
          <TabsTrigger value="instagram">Instagram</TabsTrigger>
          <TabsTrigger value="linkedin">LinkedIn</TabsTrigger>
          <TabsTrigger value="x">X</TabsTrigger>
          <TabsTrigger value="youtube">YouTube</TabsTrigger>
        </TabsList>

        <TabsContent value="instagram" className="mt-6">
          <div className="space-y-4">
            <Textarea className="min-h-[200px]" />
            <div className="flex justify-between items-center text-sm text-neutral-500">
              <span>0 / 2200 characters</span>
              <div className="flex gap-3">
                <Button variant="outline">Regenerate</Button>
                <Button variant="outline">Save Draft</Button>
                <Button>Send for Approval</Button>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { addComponent } from "./actions"
import { 
  Plus, 
  Search, 
  MoreHorizontal,
  Code2,
  Eye,
  Trash2,
  ArrowUpRight,
  LayoutGrid,
  FileCode2,
  Settings2
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { toast } from "sonner"
import { COMPONENT_GROUPS } from "@/lib/components-data"
import { cn } from "@/lib/utils"

const GROUPS = ["Layout", "Sections", "Components", "Auth", "UI Components"]

export default function AdminPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const router = useRouter()

  const [formData, setFormData] = useState({
    id: "",
    label: "",
    group: "Components",
    stack: "Tailwind",
    usage: "",
    code: ""
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSelectChange = (value: string) => {
    setFormData(prev => ({ ...prev, group: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.id || !formData.label || !formData.code) {
      toast.error("Please fill in all required fields")
      return
    }
    setIsSubmitting(true)
    
    try {
      const result = await addComponent(formData)
      if (result.success) {
        toast.success("Component published successfully")
        setFormData({ id: "", label: "", group: "Components", stack: "Tailwind", usage: "", code: "" })
        router.refresh()
      } else {
        toast.error(`Error: ${result.error}`)
      }
    } catch (err) {
      toast.error("An unexpected error occurred")
    } finally {
      setIsSubmitting(false)
    }
  }

  const allComponents = COMPONENT_GROUPS.flatMap(g => g.items.map(i => ({ ...i, group: g.label })))
  const filteredComponents = allComponents.filter(c => 
    c.label.toLowerCase().includes(searchQuery.toLowerCase()) || 
    c.id.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top Navigation */}
      <header className="border-b border-border sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-[1400px] mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <a href="/" className="flex items-center gap-2 font-bold tracking-tight">
              <div className="w-5 h-5 bg-foreground rounded-sm flex items-center justify-center">
                 <div className="w-2 h-2 bg-background rotate-45" />
              </div>
              <span className="text-sm uppercase tracking-widest">Lighten Admin</span>
            </a>
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
               <a href="/admin" className="text-foreground">Overview</a>
               <a href="/components" className="text-muted-foreground hover:text-foreground transition-colors">Library</a>
               <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Analytics</a>
               <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Settings</a>
            </nav>
          </div>
          <div className="flex items-center gap-4">
             <Button variant="ghost" size="sm" onClick={() => router.push("/")} className="text-xs uppercase tracking-widest">
                View Site <ArrowUpRight className="ml-2 h-3 w-3" />
             </Button>
             <div className="h-8 w-8 rounded-full bg-muted border border-border" />
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[1400px] w-full mx-auto p-6 md:p-10">
        <Tabs defaultValue="overview" className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
             <div className="space-y-1">
                <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                <p className="text-muted-foreground">Manage your component registry and platform health.</p>
             </div>
             <TabsList className="bg-muted/50 border border-border p-1">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="registry">Registry</TabsTrigger>
                <TabsTrigger value="publish">Publish</TabsTrigger>
             </TabsList>
          </div>

          {/* Tab: Overview */}
          <TabsContent value="overview" className="space-y-8 animate-in fade-in duration-500">
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard label="Total Components" value={allComponents.length} description="+12% from last month" icon={<LayoutGrid className="h-4 w-4" />} />
                <StatCard label="Registry Sync" value="Stable" description="All files synchronized" icon={<FileCode2 className="h-4 w-4" />} />
                <StatCard label="Active Users" value="1,284" description="+48 today" icon={<Settings2 className="h-4 w-4" />} />
             </div>

             <div className="grid grid-cols-1 lg:grid-cols-7 gap-6">
                <Card className="lg:col-span-4 border-border shadow-none bg-background">
                   <CardHeader>
                      <CardTitle className="text-lg">Recent Components</CardTitle>
                      <CardDescription>Latest additions to the shared UI library.</CardDescription>
                   </CardHeader>
                   <CardContent>
                      <div className="space-y-4">
                         {allComponents.slice(0, 5).map((c, i) => (
                           <div key={i} className="flex items-center justify-between group">
                              <div className="flex items-center gap-4">
                                 <div className="w-9 h-9 rounded-md bg-muted flex items-center justify-center border border-border">
                                    <Code2 className="h-4 w-4 text-muted-foreground" />
                                 </div>
                                 <div>
                                    <p className="text-sm font-medium">{c.label}</p>
                                    <p className="text-xs text-muted-foreground uppercase tracking-widest">{c.group}</p>
                                 </div>
                              </div>
                              <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
                                 <ArrowUpRight className="h-4 w-4" />
                              </Button>
                           </div>
                         ))}
                      </div>
                   </CardContent>
                </Card>

                <Card className="lg:col-span-3 border-border shadow-none bg-background">
                   <CardHeader>
                      <CardTitle className="text-lg">Quick Publish</CardTitle>
                      <CardDescription>Shortcut to add a component to the registry.</CardDescription>
                   </CardHeader>
                   <CardContent className="space-y-4">
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Publishing a new component will automatically update the data registry and code strings.
                      </p>
                      <Button onClick={() => (document.querySelector('[value="publish"]') as HTMLElement)?.click()} className="w-full">
                         <Plus className="mr-2 h-4 w-4" /> New Component
                      </Button>
                   </CardContent>
                </Card>
             </div>
          </TabsContent>

          {/* Tab: Registry (Table View) */}
          <TabsContent value="registry" className="animate-in fade-in duration-500">
             <Card className="border-border shadow-none bg-background">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-7">
                   <div className="space-y-1">
                      <CardTitle>Library Components</CardTitle>
                      <CardDescription>A list of all components currently in the library.</CardDescription>
                   </div>
                   <div className="relative w-64">
                      <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input 
                        placeholder="Search components..." 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-9 h-9"
                      />
                   </div>
                </CardHeader>
                <CardContent>
                   <Table>
                      <TableHeader>
                         <TableRow>
                            <TableHead className="w-[300px]">Label</TableHead>
                            <TableHead>Group</TableHead>
                            <TableHead>Identifier</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                         </TableRow>
                      </TableHeader>
                      <TableBody>
                         {filteredComponents.map((comp) => (
                           <TableRow key={comp.id}>
                              <TableCell className="font-medium">{comp.label}</TableCell>
                              <TableCell>
                                 <span className="inline-flex items-center rounded-full bg-muted px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                                    {comp.group}
                                 </span>
                              </TableCell>
                              <TableCell className="font-mono text-xs text-muted-foreground">{comp.id}</TableCell>
                              <TableCell className="text-right">
                                 <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                       <Button variant="ghost" size="icon" className="h-8 w-8">
                                          <MoreHorizontal className="h-4 w-4" />
                                       </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end" className="w-40">
                                       <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                       <DropdownMenuItem><Eye className="mr-2 h-4 w-4" /> View</DropdownMenuItem>
                                       <DropdownMenuItem><Code2 className="mr-2 h-4 w-4" /> Code</DropdownMenuItem>
                                       <DropdownMenuSeparator />
                                       <DropdownMenuItem className="text-destructive"><Trash2 className="mr-2 h-4 w-4" /> Delete</DropdownMenuItem>
                                    </DropdownMenuContent>
                                 </DropdownMenu>
                              </TableCell>
                           </TableRow>
                         ))}
                      </TableBody>
                   </Table>
                </CardContent>
             </Card>
          </TabsContent>

          {/* Tab: Publish Form */}
          <TabsContent value="publish" className="animate-in fade-in duration-500">
             <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <Card className="lg:col-span-1 border-border shadow-none bg-background">
                   <CardHeader>
                      <CardTitle>Metadata</CardTitle>
                      <CardDescription>Basic information about the component.</CardDescription>
                   </CardHeader>
                   <CardContent className="space-y-4">
                      <div className="space-y-2">
                         <Label htmlFor="id" className="text-xs uppercase tracking-widest text-muted-foreground">Component ID</Label>
                         <Input id="id" name="id" value={formData.id} onChange={handleInputChange} placeholder="e.g. hero-v1" />
                      </div>
                      <div className="space-y-2">
                         <Label htmlFor="label" className="text-xs uppercase tracking-widest text-muted-foreground">Display Name</Label>
                         <Input id="label" name="label" value={formData.label} onChange={handleInputChange} placeholder="e.g. Hero Section" />
                      </div>
                      <div className="space-y-2">
                         <Label className="text-xs uppercase tracking-widest text-muted-foreground">Group</Label>
                         <Select onValueChange={handleSelectChange} value={formData.group}>
                            <SelectTrigger>
                               <SelectValue placeholder="Select group" />
                            </SelectTrigger>
                            <SelectContent>
                               {GROUPS.map(g => <SelectItem key={g} value={g}>{g}</SelectItem>)}
                            </SelectContent>
                         </Select>
                      </div>
                      <div className="space-y-2">
                         <Label htmlFor="stack" className="text-xs uppercase tracking-widest text-muted-foreground">Stack</Label>
                         <Input id="stack" name="stack" value={formData.stack} onChange={handleInputChange} placeholder="Tailwind, Lucide" />
                      </div>
                   </CardContent>
                </Card>

                <Card className="lg:col-span-2 border-border shadow-none bg-background">
                   <CardHeader>
                      <div className="flex items-center justify-between">
                         <div className="space-y-1">
                            <CardTitle>Implementation</CardTitle>
                            <CardDescription>Component code and documentation.</CardDescription>
                         </div>
                         <Button onClick={handleSubmit} disabled={isSubmitting} size="sm">
                            {isSubmitting ? "Publishing..." : "Publish Component"}
                         </Button>
                      </div>
                   </CardHeader>
                   <CardContent className="space-y-6">
                      <div className="space-y-2">
                         <Label htmlFor="code" className="text-xs uppercase tracking-widest text-muted-foreground">Source Code (TSX)</Label>
                         <Textarea 
                           id="code" 
                           name="code" 
                           value={formData.code} 
                           onChange={handleInputChange} 
                           placeholder="export function MyComponent() { ..." 
                           className="font-mono text-xs min-h-[400px] bg-muted/30"
                         />
                      </div>
                      <div className="space-y-2">
                         <Label htmlFor="usage" className="text-xs uppercase tracking-widest text-muted-foreground">Usage Instructions</Label>
                         <Input id="usage" name="usage" value={formData.usage} onChange={handleInputChange} placeholder="Brief usage guide..." />
                      </div>
                   </CardContent>
                </Card>
             </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}

function StatCard({ label, value, description, icon }: { label: string, value: string | number, description: string, icon: React.ReactNode }) {
  return (
    <Card className="border-border shadow-none bg-background">
       <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">{label}</CardTitle>
          <div className="text-muted-foreground">{icon}</div>
       </CardHeader>
       <CardContent>
          <div className="text-2xl font-bold">{value}</div>
          <p className="text-xs text-muted-foreground mt-1">{description}</p>
       </CardContent>
    </Card>
  )
}

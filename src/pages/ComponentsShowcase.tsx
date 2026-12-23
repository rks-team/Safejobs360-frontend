import * as React from "react";
import { toast } from "sonner";
import {
  Bar,
  BarChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import {
  Check,
  Flame,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@/components/ui/tabs";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerFooter,
  DrawerClose,
} from "@/components/ui/drawer";
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart";

const sampleChartData = [
  { month: "Jan", desktop: 186, mobile: 80 },
  { month: "Feb", desktop: 305, mobile: 200 },
  { month: "Mar", desktop: 237, mobile: 120 },
  { month: "Apr", desktop: 173, mobile: 190 },
  { month: "May", desktop: 209, mobile: 130 },
  { month: "Jun", desktop: 214, mobile: 140 },
];

const sampleChartConfig = {
  desktop: {
    label: "Desktop",
    color: "hsl(var(--primary))",
  },
  mobile: {
    label: "Mobile",
    color: "hsl(var(--foreground))",
  },
};

export function ComponentsShowcase() {
  const [isChecked, setIsChecked] = React.useState<boolean>(true);
  const [isSwitchOn, setIsSwitchOn] = React.useState<boolean>(false);
  const [inputValue, setInputValue] = React.useState<string>("Production template");

  return (
    <div className="container py-12 lg:py-20 space-y-12">
      {/* Page Header */}
      <div className="space-y-4">
        <h1 className="font-display text-4xl font-semibold leading-[1.05] tracking-[-0.02em] lg:text-[3.6rem]">Component Showcase</h1>
        <p className="text-lg leading-relaxed text-muted-foreground">
          Interactive verification playground for all base UI primitives and utilities.
        </p>
      </div>

      {/* Grid of components */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Buttons */}
        <Card>
          <CardHeader>
            <CardTitle>Buttons</CardTitle>
            <CardDescription>
              Variants and sizes configured with class-variance-authority.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Button variant="default">Default</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="destructive">Destructive</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="link">Link</Button>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button size="sm">Small</Button>
              <Button size="default">Default</Button>
              <Button size="lg">Large</Button>
              <Button size="icon" aria-label="Icon button">
                <Sparkles className="h-4 w-4" />
              </Button>
              <Button disabled>Disabled</Button>
            </div>
          </CardContent>
        </Card>

        {/* Badges */}
        <Card>
          <CardHeader>
            <CardTitle>Badges</CardTitle>
            <CardDescription>
              Status indicators and tags with semantic variant tokens.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <Badge variant="default">Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="destructive">Destructive</Badge>
              <Badge variant="outline">Outline</Badge>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
              <Badge variant="secondary" className="gap-1">
                <Flame className="h-3 w-3 text-gold" /> Hot
              </Badge>
              <Badge variant="default" className="gap-1">
                <Check className="h-3 w-3" /> Verified
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Inputs */}
        <Card>
          <CardHeader>
            <CardTitle>Inputs & Form Controls</CardTitle>
            <CardDescription>
              Accessible text inputs with state binding and focus rings.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="test-input" className="text-sm font-semibold">
                Live Input
              </label>
              <Input
                id="test-input"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Type something here..."
              />
              <p className="text-xs text-muted-foreground">
                Value: <span className="font-mono text-foreground">{inputValue}</span>
              </p>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="disabled-input" className="text-sm font-semibold">
                Disabled Input
              </label>
              <Input
                id="disabled-input"
                disabled
                placeholder="Disabled input field"
              />
            </div>
          </CardContent>
        </Card>

        {/* Checkbox & Switch */}
        <Card>
          <CardHeader>
            <CardTitle>Checkbox & Switch</CardTitle>
            <CardDescription>
              Controlled boolean controls powered by Radix UI primitives.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center space-x-3">
              <Checkbox
                id="terms"
                checked={isChecked}
                onCheckedChange={(checked) => setIsChecked(Boolean(checked))}
              />
              <label
                htmlFor="terms"
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                Accept template guidelines (State: {isChecked ? "Checked" : "Unchecked"})
              </label>
            </div>

            <div className="flex items-center space-x-3">
              <Switch
                id="notifications"
                checked={isSwitchOn}
                onCheckedChange={(checked) => setIsSwitchOn(checked)}
              />
              <label
                htmlFor="notifications"
                className="text-sm font-medium leading-none"
              >
                Enable sample toggle (State: {isSwitchOn ? "Active" : "Inactive"})
              </label>
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Tabs</CardTitle>
            <CardDescription>
              Accessible tabbed view interface for grouping content.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-3 max-w-md">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="routing">Routing</TabsTrigger>
                <TabsTrigger value="query">TanStack Query</TabsTrigger>
              </TabsList>
              <TabsContent value="overview" className="space-y-2 mt-4">
                <h4 className="text-sm font-semibold">Boilerplate Architecture</h4>
                <p className="text-sm text-muted-foreground">
                  The template includes modular components in <code>src/components/ui/</code>,
                  page routing in <code>src/pages/</code>, and utility functions in{" "}
                  <code>src/lib/</code>.
                </p>
              </TabsContent>
              <TabsContent value="routing" className="space-y-2 mt-4">
                <h4 className="text-sm font-semibold">Client-Side Routing</h4>
                <p className="text-sm text-muted-foreground">
                  Configured with React Router DOM v7 providing root, components showcase,
                  and 404 fallback routes.
                </p>
              </TabsContent>
              <TabsContent value="query" className="space-y-2 mt-4">
                <h4 className="text-sm font-semibold">Query Client Provider</h4>
                <p className="text-sm text-muted-foreground">
                  TanStack Query Client is attached at application root for server-state caching,
                  background re-fetching, and mutation management.
                </p>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Accordion */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Accordion</CardTitle>
            <CardDescription>
              Radix UI accordion with smooth collapsible transitions.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger>How do I clone this for a new project?</AccordionTrigger>
                <AccordionContent>
                  Copy this repository folder, update the package name in package.json,
                  customize your pages in <code>src/pages</code>, and build away!
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>Is Tailwind dark mode configured?</AccordionTrigger>
                <AccordionContent>
                  Yes, using CSS HSL variables and the class-based dark mode strategy.
                  Toggling the theme automatically updates background and foreground tokens.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger>How are icons managed?</AccordionTrigger>
                <AccordionContent>
                  Icons are imported as individual lightweight SVG components from{" "}
                  <code>lucide-react</code>.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>

        {/* Overlays: Dialog & Drawer */}
        <Card>
          <CardHeader>
            <CardTitle>Dialog Modal</CardTitle>
            <CardDescription>
              Radix UI modal with accessible backdrop overlay, focus-trap, and ESC support.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex items-center gap-4">
            <Dialog>
              <DialogTrigger asChild>
                <Button>Open Dialog</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Edit Profile Information</DialogTitle>
                  <DialogDescription>
                    Make changes to your profile details here. Click save when you're done.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-3 py-2">
                  <Input defaultValue="Alex Johnson" placeholder="Full Name" />
                  <Input defaultValue="alex@example.com" placeholder="Email" />
                </div>
                <DialogFooter>
                  <DialogClose asChild>
                    <Button variant="outline">Cancel</Button>
                  </DialogClose>
                  <DialogClose asChild>
                    <Button onClick={() => toast.success("Profile saved successfully!")}>
                      Save Changes
                    </Button>
                  </DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Drawer (Bottom Sheet)</CardTitle>
            <CardDescription>
              Mobile-friendly swipeable drawer powered by Vaul.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex items-center gap-4">
            <Drawer>
              <DrawerTrigger asChild>
                <Button variant="outline">Open Drawer</Button>
              </DrawerTrigger>
              <DrawerContent>
                <div className="mx-auto w-full max-w-sm">
                  <DrawerHeader>
                    <DrawerTitle>Quick Actions</DrawerTitle>
                    <DrawerDescription>
                      Perform actions directly from this drawer sheet.
                    </DrawerDescription>
                  </DrawerHeader>
                  <div className="p-4 space-y-2">
                    <Button
                      className="w-full"
                      onClick={() => toast.info("Action triggered from Drawer")}
                    >
                      Trigger Notification
                    </Button>
                  </div>
                  <DrawerFooter>
                    <DrawerClose asChild>
                      <Button variant="outline">Close Drawer</Button>
                    </DrawerClose>
                  </DrawerFooter>
                </div>
              </DrawerContent>
            </Drawer>
          </CardContent>
        </Card>

        {/* Notifications (Toasts) */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Notifications (Sonner)</CardTitle>
            <CardDescription>
              Non-intrusive toast messages for feedback, status, and alerts.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-3">
            <Button
              variant="default"
              onClick={() => toast.success("Operation completed successfully!")}
            >
              Success Toast
            </Button>
            <Button
              variant="destructive"
              onClick={() => toast.error("An error occurred during submission.")}
            >
              Error Toast
            </Button>
            <Button
              variant="secondary"
              onClick={() => toast.info("Here is an informative notification message.")}
            >
              Info Toast
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                toast("Event alert", {
                  description: "Custom event notification with action button.",
                  action: {
                    label: "Undo",
                    onClick: () => toast("Action undone"),
                  },
                });
              }}
            >
              Action Toast
            </Button>
          </CardContent>
        </Card>

        {/* Recharts Data Visualization */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Data Visualization (Recharts)</CardTitle>
            <CardDescription>
              Responsive charts themed dynamically with CSS tokens and custom tooltips.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={sampleChartConfig}
              className="h-[300px] w-full"
            >
              <BarChart data={sampleChartData}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip
                  cursor={{ fill: "hsl(var(--foreground) / 0.05)" }}
                  content={<ChartTooltipContent />}
                />
                <Bar
                  dataKey="desktop"
                  fill="hsl(var(--primary))"
                  radius={[4, 4, 0, 0]}
                />
                <Bar
                  dataKey="mobile"
                  fill="hsl(var(--foreground))"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ChartContainer>
          </CardContent>
          <CardFooter className="text-xs text-muted-foreground border-t border-foreground/10 pt-4 lg:pt-4">
            Showing sample traffic distribution across desktop and mobile devices.
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}

import * as React from "react"
import * as DialogPrimitive from "@radix-ui/react-dialog"
import { X } from "lucide-react"
import { cn } from "@/lib/utils"
import { PanelGroup, Panel, PanelResizeHandle } from "react-resizable-panels"

const Drawer = DialogPrimitive.Root

const DrawerTrigger = DialogPrimitive.Trigger

const DrawerPortal = DialogPrimitive.Portal

const DrawerClose = DialogPrimitive.Close

const DrawerOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn(
      "fixed inset-0 z-50 bg-black/10 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 pointer-events-none",
      className
    )}
    {...props}
  />
))
DrawerOverlay.displayName = DialogPrimitive.Overlay.displayName

const DrawerContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> & {
    overlay?: boolean
    /**
     * If true, interacting outside will close the drawer.
     * Defaults to false so the drawer stays open while the user
     * types or clicks on the rest of the screen.
     */
    closeOnInteractOutside?: boolean
    /**
     * Default size of the drawer panel (in percentage, 0-100)
     * Defaults to 30
     */
    defaultSize?: number
    /**
     * Minimum size of the drawer panel (in percentage, 0-100)
     * Defaults to 15
     */
    minSize?: number
    /**
     * Maximum size of the drawer panel (in percentage, 0-100)
     * Defaults to 80
     */
    maxSize?: number
  }
>(
  (
    {
      className,
      children,
      overlay = true,
      closeOnInteractOutside = false,
      defaultSize = 30,
      minSize = 15,
      maxSize = 80,
      onInteractOutside,
      ...props
    },
    ref
  ) => (
    <DrawerPortal>
      {overlay && <DrawerOverlay />}
      <DialogPrimitive.Content
        ref={ref}
        className={cn(
          "fixed inset-0 z-50 pointer-events-none border-0 bg-transpant shadow-none duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
          className
        )}
        onInteractOutside={(event) => {
          onInteractOutside?.(event)
          if (!closeOnInteractOutside) {
            event.preventDefault()
          }
        }}
        onEscapeKeyDown={(event) => {
          // Allow escape key to pass through to terminal
          event.preventDefault()
        }}
        onOpenAutoFocus={(event) => {
          // Prevent auto-focus when drawer opens - allows terminal to keep focus
          event.preventDefault()
        }}
        onCloseAutoFocus={(event) => {
          // Prevent auto-focus when drawer closes
          event.preventDefault()
        }}
        onPointerDownOutside={(event) => {
          // Allow pointer events outside to reach terminal
          if (!closeOnInteractOutside) {
            event.preventDefault()
          }
        }}
        {...props}
      >
        <PanelGroup direction="horizontal" className="h-full pointer-events-none">
          <Panel 
            defaultSize={100 - defaultSize} 
            minSize={100 - maxSize} 
            maxSize={100 - minSize}
            className="pointer-events-none"
          >
            {/* Empty space - allows clicks and keyboard events to pass through to terminal */}
          </Panel>
          <PanelResizeHandle className="w-1 bg-border/50 hover:bg-border transition-colors cursor-col-resize active:bg-[#1d1d26] pointer-events-auto" />
          <Panel 
            defaultSize={defaultSize} 
            minSize={minSize} 
            maxSize={maxSize}
            className="bg-[#1d1d26] border-l shadow-lg pointer-events-auto"
          >
            <div className="h-full w-full relative">
              {children}
              <DialogPrimitive.Close className="absolute right-4 top-4 z-10 flex items-center justify-center w-6 h-6 bg-white rounded-sm text-black transition-all duration-200 hover:scale-110 hover:rotate-90 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#1d1d26] disabled:pointer-events-none shadow-md">
                <X className="h-5 w-5" />
                <span className="sr-only">Close</span>
              </DialogPrimitive.Close>
            </div>
          </Panel>
        </PanelGroup>
      </DialogPrimitive.Content>
    </DrawerPortal>
  )
)
DrawerContent.displayName = DialogPrimitive.Content.displayName

const DrawerHeader = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "flex flex-col space-y-1.5 text-center sm:text-left",
      className
    )}
    {...props}
  />
)
DrawerHeader.displayName = "DrawerHeader"

const DrawerFooter = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
      className
    )}
    {...props}
  />
)
DrawerFooter.displayName = "DrawerFooter"

const DrawerTitle = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn(
      "text-lg font-semibold leading-none tracking-tight",
      className
    )}
    {...props}
  />
))
DrawerTitle.displayName = DialogPrimitive.Title.displayName

const DrawerDescription = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description
    ref={ref}
    className={cn("text-sm text-muted-foreground", className)}
    {...props}
  />
))
DrawerDescription.displayName = DialogPrimitive.Description.displayName

export {
  Drawer,
  DrawerPortal,
  DrawerOverlay,
  DrawerClose,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerFooter,
  DrawerTitle,
  DrawerDescription,
} 
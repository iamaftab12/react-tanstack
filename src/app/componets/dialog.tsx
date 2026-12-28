import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export function DialogDemo() {
  return (
    <div className="flex gap-2">
      <Dialog>
        <DialogTrigger render={<Button variant="outline" />}>
          Default dialog
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete project?</DialogTitle>
            <DialogDescription>This action cannot be undone.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
            <DialogClose render={<Button variant="destructive" />}>Delete</DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog>
        <DialogTrigger render={<Button />}>Custom dialog</DialogTrigger>
        {/* Header, scrolling iframe body and footer; the corner close button is turned off */}
        <DialogContent
          showCloseButton={false}
          className="gap-0 overflow-hidden rounded-lg p-0 sm:max-w-2xl"
        >
          <DialogHeader className="border-b p-4">
            <DialogTitle>Workspace guidelines</DialogTitle>
            <DialogDescription>Content loaded in an iframe.</DialogDescription>
          </DialogHeader>
          <iframe
            src="/dialog-content.html"
            title="Workspace guidelines"
            className="h-[60vh] w-full border-0 bg-white"
          />
          <DialogFooter className="border-t p-4">
            <DialogClose render={<Button variant="outline" />}>Close</DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

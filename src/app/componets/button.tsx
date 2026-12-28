import { Button } from "@/components/ui/button";

export function ButtonDemo() {
  return (
    <>
      <Button variant="default">Button component</Button>
      <Button variant="default" className="custom-btn-style ">
        Custom button
      </Button>
    </>
  );
}

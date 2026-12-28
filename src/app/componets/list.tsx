import { ChevronRightIcon, FileTextIcon, ShieldCheckIcon, UsersIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";

const entries = [
  {
    title: "Project files",
    description: "Default look with an outline border.",
    icon: FileTextIcon,
    variant: "outline",
    className: "",
  },
  {
    title: "Team members",
    description: "Customized with className: colors, border and radius.",
    icon: UsersIcon,
    variant: "outline",
    className: "rounded-md border-purple-400 bg-purple-50",
  },
  {
    title: "Security check",
    description: "Customized with a new 'success' variant.",
    icon: ShieldCheckIcon,
    variant: "success",
    className: "",
  },
] as const;

export function ListDemo() {
  return (
    <ItemGroup className="mx-auto max-w-md">
      {entries.map(({ title, description, icon: Icon, variant, className }) => (
        <Item key={title} role="listitem" variant={variant} className={className}>
          <ItemMedia variant="icon">
            <Icon />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>{title}</ItemTitle>
            <ItemDescription>{description}</ItemDescription>
          </ItemContent>
          <ItemActions>
            <Button variant="ghost" size="icon-sm" aria-label={`Open ${title}`}>
              <ChevronRightIcon />
            </Button>
          </ItemActions>
        </Item>
      ))}
    </ItemGroup>
  );
}

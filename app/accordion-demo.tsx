import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function AccordionDemo() {
  return (
    <Accordion defaultValue="item2" type="single" collapsible className="max-w-[400px]">
      <AccordionItem value="item1">
        <AccordionTrigger>Product information</AccordionTrigger>

        <AccordionContent>
          <p className="text-muted-foreground">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure sed
            ipsam officia quia suscipit alias sint inventore, cupiditate
            consequatur, quasi beatae fugiat veritatis quas, repellendus neque
            voluptas? Expedita, eaque cupiditate.
          </p>

          <p className="text-muted-foreground">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Natus
            ducimus dicta quae nihil ea explicabo suscipit, facilis itaque
            minima, quod magni! Molestias atque natus alias nemo odio, fugit
            laboriosam omnis.
          </p>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item2">
        <AccordionTrigger>Manufacturing Details</AccordionTrigger>

        <AccordionContent>
          <p className="text-muted-foreground">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure sed
            ipsam officia quia suscipit alias sint inventore, cupiditate
            consequatur, quasi beatae fugiat veritatis quas, repellendus neque
            voluptas? Expedita, eaque cupiditate.
          </p>

          <p className="text-muted-foreground">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Natus
            ducimus dicta quae nihil ea explicabo suscipit, facilis itaque
            minima, quod magni! Molestias atque natus alias nemo odio, fugit
            laboriosam omnis.
          </p>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item3">
        <AccordionTrigger>Measurements</AccordionTrigger>

        <AccordionContent>
          <p className="text-muted-foreground">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure sed
            ipsam officia quia suscipit alias sint inventore, cupiditate
            consequatur, quasi beatae fugiat veritatis quas, repellendus neque
            voluptas? Expedita, eaque cupiditate.
          </p>

          <p className="text-muted-foreground">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Natus
            ducimus dicta quae nihil ea explicabo suscipit, facilis itaque
            minima, quod magni! Molestias atque natus alias nemo odio, fugit
            laboriosam omnis.
          </p>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

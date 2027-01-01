import type { Item } from "@/lib/content";
import { Rich } from "./Rich";

export function Boxes({ items }: { items: Item[] }) {
  return (
    <ul className="bx">
      {items.map((item) => (
        <li key={item.title}>
          <h3>{item.title}</h3>
          <p>
            <Rich text={item.text} />
          </p>
        </li>
      ))}
    </ul>
  );
}

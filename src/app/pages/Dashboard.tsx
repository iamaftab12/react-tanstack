import { ButtonDemo } from "../componets/button";
import { CardEdgeToEdge } from "../componets/card";
import { DialogDemo } from "../componets/dialog";
import { ListDemo } from "../componets/list";
import { TableDemo } from "../componets/table";

export default function Dashboard() {
  return (
    <div className="app-dashboard-wrapper">
      <section>
        <h3>Button</h3>
        <div className="flex items-center flex-col mt-2">
          <ButtonDemo />
        </div>
      </section>

      <section className="mt-5">
        <h3>Data table</h3>
        <div className="flex items-center flex-col mt-4">
          <TableDemo />
        </div>
      </section>


      <section className="mt-5">
        <h3>Card</h3>
        <div className="flex items-center flex-col mt-4">
        <div className="flex w-full flex-wrap items-start justify-center gap-4">
          <CardEdgeToEdge />
        </div>
        </div>
      </section>

      <section className="mt-5">
        <h3>List</h3>
        <div className="mt-4">
          <ListDemo />
        </div>
      </section>

      <section className="mt-5 pb-10">
        <h3>Dialog</h3>
        <div className="flex items-center flex-col mt-4">
          <DialogDemo />
        </div>
      </section>
    </div>
  );
}

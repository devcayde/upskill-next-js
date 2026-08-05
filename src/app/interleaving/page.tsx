import { ClientComponentsOne } from "@/components/client-component-one";
import { ServerCOmponentsOne } from "@/components/server-component-one";

export default function Interleaving() {
  return (
    <div>
      <h1>Interleaving page</h1>
      {/* <ServerCOmponentsOne /> */}
      <ClientComponentsOne>
        <ServerCOmponentsOne />
      </ClientComponentsOne>
    </div>
  );
}

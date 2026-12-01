import "./index.css";
import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Command, CommandInput, CommandItem, CommandList } from "@/components/ui/command";

function Probe() {
  const [n, setN] = useState(0);
  return (
    <div className="p-8 flex flex-col gap-4">
      <Button id="probe-btn" onClick={() => setN(n + 1)}>Clicked {n}</Button>
      <Dialog>
        <DialogTrigger asChild><Button variant="outline" id="probe-dialog">Open dialog</Button></DialogTrigger>
        <DialogContent><DialogHeader><DialogTitle>Radix works</DialogTitle></DialogHeader>
          <Command><CommandInput placeholder="cmdk works…" /><CommandList><CommandItem>Skylift</CommandItem></CommandList></Command>
        </DialogContent>
      </Dialog>
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<StrictMode><Probe /></StrictMode>);

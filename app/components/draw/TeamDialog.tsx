import { Dialog, DialogContent } from "@/components/ui/dialog";

export default function TeamDialog({
  open,
  setOpen,
  team,
}: {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  team: { fullName: string; association: string };
}) {
  const { fullName, association } = team;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="aspect-[1.414/1] w-[70vw] p-0 rounded-none border-0">
        <div className="grid grid-rows-[1.15fr_1.85fr]">
          <div className="relative bg-[url(/png/bg/ucl-bg-7.png)] bg-fixed bg-cover" />
          <div className="flex flex-col bg-white items-center justify-center">
            <h3 className="scroll-m-20 mb-8 text-center text-5xl font-extrabold tracking-tight text-black">
              {fullName}
            </h3>
            <h3 className="scroll-m-20 mb-8 uppercase text-center text-5xl font-extrabold tracking-tight text-black">
              ({association})
            </h3>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

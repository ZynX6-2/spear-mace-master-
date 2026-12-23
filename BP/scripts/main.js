import { world, system } from "@minecraft/server";
world.beforeEvents.chatSend.subscribe((ev) => {
  if (ev.message === "!lunge") {
    ev.cancel = true;
    doLungeSwap(ev.sender);
  }
});
function doLungeSwap(player) {
  const inv = player.getComponent("inventory").container;
  let spearSlot = -1;
  let maceSlot = -1;
  for (let i = 0; i < 9; i++) {
    const item = inv.getItem(i);
    if (!item) continue;
    if (item.typeId.includes("spear")) spearSlot = i;
    if (item.typeId.includes("mace")) maceSlot = i;
  }
  if (spearSlot === -1 || maceSlot === -1) {
    player.sendMessage("خاصك Spear و Mace فـ Hotbar!");
    return;
  }
  player.selectedSlotIndex = spearSlot;
  system.runTimeout(() => {
    player.selectedSlotIndex = maceSlot;
    player.sendMessage("Lunge Swap ناضي!");
  }, 2);
}

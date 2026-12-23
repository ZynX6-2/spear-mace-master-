import { world, system } from "@minecraft/server";

world.beforeEvents.chatSend.subscribe((ev) => {
  const msg = ev.message.trim();
  if (msg === "!lunge" || msg === "lunge") {
    ev.cancel = true;
    doLungeSwap(ev.sender);
  }
});

function doLungeSwap(player) {
  player.sendMessage("§eكيقلب على Spear و Mace...");

  const invComp = player.getComponent("minecraft:inventory");
  if (!invComp) {
    player.sendMessage("§cماكاينش Inventory!");
    return;
  }
  const inv = invComp.container;

  let spearSlot = -1;
  let maceSlot = -1;

  for (let i = 0; i < 9; i++) {
    const item = inv.getItem(i);
    if (!item) continue;
    const id = item.typeId.toLowerCase();
    if (id.includes("spear")) spearSlot = i;
    if (id.includes("mace")) maceSlot = i;
  }

  if (spearSlot === -1) {
    player.sendMessage("§cمالقيتش Spear! حطو فـ Hotbar");
    return;
  }
  if (maceSlot === -1) {
    player.sendMessage("§cمالقيتش Mace! حطو فـ Hotbar");
    return;
  }

  player.sendMessage("§aلقيت Spear فـ " + (spearSlot + 1) + " و Mace فـ " + (maceSlot + 1));

  player.selectedSlotIndex = spearSlot;

  system.runTimeout(() => {
    player.selectedSlotIndex = maceSlot;
    player.sendMessage("§a§lLunge Swap ناضي! 🔥");
  }, 4);
}

// حتى Wind Charge كيدير Lunge Swap
world.afterEvents.itemUse.subscribe((ev) => {
  if (ev.itemStack.typeId === "minecraft:wind_charge") {
    doLungeSwap(ev.source);
  }
});

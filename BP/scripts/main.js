import { world, system } from "@minecraft/server";

// هادي باش نعرفو واش الـ Pack خدام
world.afterEvents.playerSpawn.subscribe((ev) => {
  ev.player.sendMessage("§a§l[Spear Mace] Pack خدام! ✅ كتب !lunge");
});

world.beforeEvents.chatSend.subscribe((ev) => {
  const msg = ev.message.trim().toLowerCase();
  if (msg === "!lunge" || msg === "lunge") {
    ev.cancel = true;
    doLungeSwap(ev.sender);
  }
});

function doLungeSwap(player) {
  const inv = player.getComponent("minecraft:inventory").container;
  let spearSlot = -1;
  let maceSlot = -1;

  for (let i = 0; i < 9; i++) {
    const item = inv.getItem(i);
    if (!item) continue;
    const id = item.typeId.toLowerCase();
    if (id.includes("spear")) spearSlot = i;
    if (id.includes("mace")) maceSlot = i;
  }

  if (spearSlot === -1 || maceSlot === -1) {
    player.sendMessage("§cخاصك Spear + Mace فـ Hotbar!");
    return;
  }

  // 1 - هز Spear
  player.selectedSlotIndex = spearSlot;

  // 2 - من بعد 0.2 ثانية، بدل لـ Mace
  system.runTimeout(() => {
    player.selectedSlotIndex = maceSlot;
    player.sendMessage("§a§lLunge Swap ناضي! 🔥");
  }, 4);
}


let equipment = {
  weapon: null,
    magic: null,
      helmet: null,
        armor: null,
          boots: null
          };

          function equipItem(index) {
            const item = inventory[index];

              if (!item) return;

                if (!equipment.hasOwnProperty(item.type)) {
                    alert("Этот предмет нельзя экипировать!");
                        return;
                          }

                            equipment[item.type] = item;
                              inventory.splice(index, 1);

                                alert("Надето: " + item.name);
                                }

                                function removeEquipment(type) {
                                  const item = equipment[type];

                                    if (!item) return;

                                      inventory.push(item);
                                        equipment[type] = null;

                                          alert("Снято: " + item.name);
                                          }

                                          function getStats() {
                                            let damage = 5;
                                              let defense = 0;

                                                Object.values(equipment).forEach(item => {
                                                    if (!item) return;
                                                        damage += item.damage || 0;
                                                            defense += item.defense || 0;
                                                              });

                                                                return {damage, defense};
                                                                }

                                                                function showEquipment() {
                                                                  let text = "ЭКИПИРОВКА ABYSS\n\n";

                                                                    for (const [type,item] of Object.entries(equipment)) {
                                                                        text += type.toUpperCase() + ": ";
                                                                            text += item ? item.icon + " " + item.name : "Пусто";
                                                                                text += "\n";
                                                                                  }

                                                                                    const stats = getStats();

                                                                                      text += "\nУРОН: " + stats.damage;
                                                                                        text += "\nЗАЩИТА: " + stats.defense;

                                                                                          alert(text);
                                                                                          }

                                                                                          function selectEquipment() {
                                                                                            if (!inventory.length) {
                                                                                                alert("Инвентарь пуст!");
                                                                                                    return;
                                                                                                      }

                                                                                                        let choice = prompt(
                                                                                                            inventory.map((item,i) =>
                                                                                                                  `${i+1}. ${item.icon} ${item.name} (${item.type})`
                                                                                                                      ).join("\n") +
                                                                                                                          "\n\nВведи номер предмета:"
                                                                                                                            );

                                                                                                                              const index = Number(choice)-1;

                                                                                                                                if (Number.isInteger(index) && index >= 0 && index < inventory.length) {
                                                                                                                                    equipItem(index);
                                                                                                                                      }
                                                                                                                                      }
                                                                                                                                      
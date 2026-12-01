
const items = [
  {
      name: "Ржавый меч",
          type: "weapon",
              rarity: "Обычный",
                  damage: 10,
                      icon: "⚔️"
                        },
                          {
                              name: "Посох мрака",
                                  type: "magic",
                                      rarity: "Редкий",
                                          damage: 25,
                                              icon: "🔮"
                                                },
                                                  {
                                                      name: "Железный шлем",
                                                          type: "helmet",
                                                              rarity: "Необычный",
                                                                  defense: 5,
                                                                      icon: "⛑️"
                                                                        },
                                                                          {
                                                                              name: "Броня рыцаря",
                                                                                  type: "armor",
                                                                                      rarity: "Эпический",
                                                                                          defense: 20,
                                                                                              icon: "🛡️"
                                                                                                },
                                                                                                  {
                                                                                                      name: "Сапоги странника",
                                                                                                          type: "boots",
                                                                                                              rarity: "Обычный",
                                                                                                                  defense: 3,
                                                                                                                      icon: "🥾"
                                                                                                                        }
                                                                                                                        ];

                                                                                                                        let inventory = [...items];

                                                                                                                        function showInventory() {
                                                                                                                          let result = "ИНВЕНТАРЬ ABYSS\n\n";

                                                                                                                            inventory.forEach((item, index) => {
                                                                                                                                result += `${index + 1}. ${item.icon} ${item.name}\n`;
                                                                                                                                    result += `Редкость: ${item.rarity}\n`;

                                                                                                                                        if (item.damage) result += `Урон: ${item.damage}\n`;
                                                                                                                                            if (item.defense) result += `Защита: ${item.defense}\n`;

                                                                                                                                                result += "\n";
                                                                                                                                                  });

                                                                                                                                                    alert(result);
                                                                                                                                                    }
                                                                                                                                                    
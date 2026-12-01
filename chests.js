
const lootTable = [
  {name:"Ржавый меч",type:"weapon",rarity:"Обычный",damage:10,icon:"⚔️",chance:40},
    {name:"Стальной топор",type:"weapon",rarity:"Необычный",damage:18,icon:"🪓",chance:25},
      {name:"Посох мрака",type:"magic",rarity:"Редкий",damage:30,icon:"🔮",chance:18},
        {name:"Клинок бездны",type:"weapon",rarity:"Эпический",damage:45,icon:"🗡️",chance:12},
          {name:"Меч разрушителя",type:"weapon",rarity:"Легендарный",damage:70,icon:"⚔️",chance:5}
          ];

          const rarityColors = {
            "Обычный":"#aaaaaa",
              "Необычный":"#45c66b",
                "Редкий":"#398cff",
                  "Эпический":"#b45cff",
                    "Легендарный":"#ffb52e"
                    };

                    let chests = [
                      {x:180,y:278,opened:false},
                        {x:470,y:228,opened:false}
                        ];

                        function randomLoot(){
                          let roll=Math.random()*100;
                            let total=0;

                              for(const item of lootTable){
                                  total+=item.chance;
                                      if(roll<total) return {...item};
                                        }

                                          return {...lootTable[0]};
                                          }

                                          function openChest(){
                                            let chest=chests.find(c=>
                                                !c.opened &&
                                                    Math.abs(hero.x-c.x)<55 &&
                                                        Math.abs(hero.y+40-c.y)<65
                                                          );

                                                            if(!chest){
                                                                alert("Подойди ближе к сундуку!");
                                                                    return;
                                                                      }

                                                                        chest.opened=true;
                                                                          const item=randomLoot();

                                                                            inventory.push(item);

                                                                              alert(
                                                                                  "СУНДУК ОТКРЫТ!\n\n"+
                                                                                      item.icon+" "+item.name+
                                                                                          "\nРедкость: "+item.rarity+
                                                                                              "\nУрон: "+(item.damage||0)
                                                                                                );
                                                                                                }

                                                                                                function drawChests(ctx){
                                                                                                  chests.forEach(chest=>{
                                                                                                      ctx.fillStyle=chest.opened?"#594b48":"#9b632d";
                                                                                                          ctx.fillRect(chest.x,chest.y,32,24);

                                                                                                              ctx.fillStyle="#e6b84d";
                                                                                                                  ctx.fillRect(chest.x+13,chest.y+7,6,9);

                                                                                                                      ctx.fillStyle="#d49b50";
                                                                                                                          ctx.fillRect(chest.x,chest.y,32,5);
                                                                                                                            });
                                                                                                                            }
                                                                                                                            
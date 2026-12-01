
const monsterTypes = {
  skeleton: {
      name: "Скелет",
          hp: 50,
              damage: 8,
                  color: "#c5c0b9",
                      speed: 1
                        },
                          goblin: {
                              name: "Гоблин",
                                  hp: 35,
                                      damage: 5,
                                          color: "#65a64d",
                                              speed: 2
                                                },
                                                  demon: {
                                                      name: "Демон",
                                                          hp: 100,
                                                              damage: 15,
                                                                  color: "#b53e4e",
                                                                      speed: 1.3
                                                                        },
                                                                          boss: {
                                                                              name: "Повелитель бездны",
                                                                                  hp: 500,
                                                                                      damage: 25,
                                                                                          color: "#7924a8",
                                                                                              speed: 0.8
                                                                                                }
                                                                                                };

                                                                                                let monsters = [];

                                                                                                function createMonster(type,x,y) {
                                                                                                  const data = monsterTypes[type];

                                                                                                    monsters.push({
                                                                                                        type,
                                                                                                            name: data.name,
                                                                                                                x,
                                                                                                                    y,
                                                                                                                        hp: data.hp,
                                                                                                                            maxHp: data.hp,
                                                                                                                                damage: data.damage,
                                                                                                                                    speed: data.speed,
                                                                                                                                        color: data.color,
                                                                                                                                            attackCooldown: 0
                                                                                                                                              });
                                                                                                                                              }

                                                                                                                                              function updateMonsters() {
                                                                                                                                                monsters.forEach(m => {
                                                                                                                                                    if(m.hp<=0) return;

                                                                                                                                                        const distance = hero.x-m.x;

                                                                                                                                                            if(Math.abs(distance)<180) {
                                                                                                                                                                  m.x += Math.sign(distance)*m.speed;
                                                                                                                                                                      }

                                                                                                                                                                          m.attackCooldown--;

                                                                                                                                                                              if(Math.abs(distance)<35 && m.attackCooldown<=0) {
                                                                                                                                                                                    hero.hp = Math.max(0,hero.hp-m.damage);
                                                                                                                                                                                          m.attackCooldown = 60;
                                                                                                                                                                                              }
                                                                                                                                                                                                });

                                                                                                                                                                                                  monsters = monsters.filter(m=>m.hp>0);
                                                                                                                                                                                                  }

                                                                                                                                                                                                  function drawMonsters(ctx) {
                                                                                                                                                                                                    monsters.forEach(m=>{
                                                                                                                                                                                                        ctx.fillStyle=m.color;
                                                                                                                                                                                                            ctx.fillRect(m.x,m.y,32,38);

                                                                                                                                                                                                                // Глаза
                                                                                                                                                                                                                    ctx.fillStyle="#ffffff";
                                                                                                                                                                                                                        ctx.fillRect(m.x+7,m.y+9,5,5);
                                                                                                                                                                                                                            ctx.fillRect(m.x+20,m.y+9,5,5);

                                                                                                                                                                                                                                // Здоровье
                                                                                                                                                                                                                                    ctx.fillStyle="#411b28";
                                                                                                                                                                                                                                        ctx.fillRect(m.x,m.y-10,32,5);

                                                                                                                                                                                                                                            ctx.fillStyle="#e84152";
                                                                                                                                                                                                                                                ctx.fillRect(
                                                                                                                                                                                                                                                      m.x,
                                                                                                                                                                                                                                                            m.y-10,
                                                                                                                                                                                                                                                                  32*(m.hp/m.maxHp),
                                                                                                                                                                                                                                                                        5
                                                                                                                                                                                                                                                                            );
                                                                                                                                                                                                                                                                              });
                                                                                                                                                                                                                                                                              }

                                                                                                                                                                                                                                                                              function damageMonsters(amount) {
                                                                                                                                                                                                                                                                                monsters.forEach(m=>{
                                                                                                                                                                                                                                                                                    if(Math.abs(m.x-hero.x)<75) {
                                                                                                                                                                                                                                                                                          m.hp-=amount;
                                                                                                                                                                                                                                                                                              }
                                                                                                                                                                                                                                                                                                });
                                                                                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                                                                                

const heroAnimation = {
  frame: 0,
    timer: 0,
      state: "idle",
        facing: 1
        };

        function updateHeroAnimation() {
          if (hero.vy < -1) {
              heroAnimation.state = "jump";
                } else if (hero.vy > 1) {
                    heroAnimation.state = "fall";
                      } else if (keys.left || keys.right) {
                          heroAnimation.state = "walk";
                            } else {
                                heroAnimation.state = "idle";
                                  }

                                    if (keys.left) heroAnimation.facing = -1;
                                      if (keys.right) heroAnimation.facing = 1;

                                        heroAnimation.timer++;

                                          if (heroAnimation.timer > 9) {
                                              heroAnimation.frame =
                                                    (heroAnimation.frame + 1) % 4;
                                                        heroAnimation.timer = 0;
                                                          }
                                                          }

                                                          function drawHero(ctx) {
                                                            updateHeroAnimation();

                                                              let x = hero.x;
                                                                let y = hero.y;

                                                                  ctx.save();

                                                                    if (heroAnimation.facing === -1) {
                                                                        ctx.translate(x + 30, 0);
                                                                            ctx.scale(-1, 1);
                                                                                x = 0;
                                                                                  }

                                                                                    // Ноги
                                                                                      ctx.fillStyle = "#29253e";
                                                                                        ctx.fillRect(x+5,y+29,8,11);
                                                                                          ctx.fillRect(x+18,y+29,8,11);

                                                                                            // Тело
                                                                                              ctx.fillStyle = "#55417b";
                                                                                                ctx.fillRect(x+4,y+12,23,20);

                                                                                                  // Броня
                                                                                                    ctx.fillStyle = "#a58ad6";
                                                                                                      ctx.fillRect(x+7,y+15,17,12);

                                                                                                        // Голова
                                                                                                          ctx.fillStyle = "#e5c4a0";
                                                                                                            ctx.fillRect(x+7,y+1,17,15);

                                                                                                              // Волосы
                                                                                                                ctx.fillStyle = "#29213c";
                                                                                                                  ctx.fillRect(x+5,y,19,6);

                                                                                                                    // Глаз
                                                                                                                      ctx.fillStyle = "#77eaff";
                                                                                                                        ctx.fillRect(x+19,y+8,4,3);

                                                                                                                          // Плащ
                                                                                                                            ctx.fillStyle = "#33234d";
                                                                                                                              ctx.fillRect(x+1,y+15,5,19);

                                                                                                                                // Меч
                                                                                                                                  ctx.fillStyle = "#d9e8ff";
                                                                                                                                    ctx.fillRect(x+27,y+17,4,19);
                                                                                                                                      ctx.fillStyle = "#b58cff";
                                                                                                                                        ctx.fillRect(x+25,y+17,8,3);

                                                                                                                                          ctx.restore();
                                                                                                                                          }

                                                                                                                                          function drawHeroMagic(ctx) {
                                                                                                                                            ctx.fillStyle = "#8c54ff";
                                                                                                                                              ctx.beginPath();
                                                                                                                                                ctx.arc(hero.x+32,hero.y+20,7,0,Math.PI*2);
                                                                                                                                                  ctx.fill();
                                                                                                                                                  }
                                                                                                                                                  
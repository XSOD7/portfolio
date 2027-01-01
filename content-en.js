// 영어판(en.html)의 이름, 연락처, 용도별 문구입니다. 한국어판은 content.js에서 고칩니다.
window.내용 = {
  이름: "Janghyeon",
  아이디: "OIOX_D",

  // 비워 두면("") 그 줄은 사이트에 나오지 않습니다.
  연락처: {
    네이버메일: "",
    구글메일: "kjokjo131313@gmail.com",
    디스코드: "jang_hyeon7",
    깃허브: "",
  },

  // 처음 열었을 때 고를 보기. 영어판은 외주 의뢰인이 주로 본다.
  기본: "client",

  // 단추와 안내에 쓰는 짧은 말
  말: {
    제목: "Janghyeon – Portfolio",
    네이버메일: "Naver Mail",
    구글메일: "Email",
    디스코드: "Discord",
    그룹: "Roblox group",
    공개한게임: "Live on Roblox",
    바뀜: (view, first) => `Showing the ${view} view. The first project is ${first}.`,
    없음: "none",
    복사: "Copy link to this view",
    복사함: "Copied",
    복사하세요: "Copy this link",
  },

  // false로 바꾸면 그 작품이 사이트에서 빠집니다.
  보이기: { wreck: true, hotel: true, aqua: true, pvp: true, hover: true, glow: true, motion: true, dance: true, recoil: true },

  보기: {
    client: {
      버튼: "Hire me",
      소개: "I build Roblox scripts, models and maps, Minecraft plugins and web apps on commission.",
      그림: "img/aqua-night.webp",
      그림설명: "The fountain square in Aqua Tycoon at night, with string lights, cherry trees and rows of houses",
      순서: ["hotel", "wreck", "motion", "aqua", "glow", "dance", "pvp", "hover", "recoil"],
      제목: "What you can hire me for",
      일: [
        ["Roblox scripting", "Game systems, data saving, shops and UI. I build new features or add to an existing game."],
        ["Roblox models and maps", "Buildings, furniture, props, weapons, characters, creatures and whole towns, optimized and ready to use in your game."],
        ["Roblox animation", "Attacks, skills and hit reactions for players and monsters, plus dances, made to fit your hit timing and length."],
        ["Minecraft plugins", "Custom menus, skills, game modes and resource packs."],
        ["Web and PC programs", "Small web services, or programs that connect a phone and a PC."],
      ],
      연락제목: "Have something in mind?",
      연락글: "Send me what you need, any reference images and your deadline. I work over text chat and email.",
      메일제목: "Commission request",
    },
    roblox: {
      버튼: "Roblox team",
      소개: "I make Roblox games end to end, from scripting and modeling to release. I am also building two games with teams.",
      그림: "img/glow-village.webp",
      그림위치: "36% 50%",
      그림설명: "The night village in Glowkeeper, with glowing animals gathered around lanterns",
      순서: ["hotel", "wreck", "glow", "motion", "aqua", "dance", "recoil", "pvp", "hover"],
      제목: "What I can do on a team",
      일: [
        ["Scripting", "Server logic, data saving, shops, pathfinding and UI in Luau. My hotel game alone has over 100,000 lines."],
        ["Models and maps", "I make buildings, furniture, characters, creatures and towns, and bring them into Roblox. I keep triangle counts low and prepare lighter models for slower devices."],
        ["Animation and effects", "Combat animations for players and monsters, dances, and the stage effects that go with them."],
        ["UI", "I build GUIs and check them at both PC and phone sizes."],
        ["Release", "I have handled shop items, badges, game passes, translation into 14 languages and public release."],
      ],
      연락제목: "Let's build it together",
      연락글: "Tell me about your team's game and the role you need.",
      메일제목: "Roblox team offer",
    },
    dev: {
      버튼: "Dev team",
      소개: "I make Roblox games, Minecraft servers and mobile web apps, and I take them all the way to real use.",
      그림: "img/pvp-lobby.webp",
      그림설명: "The Ability PvP server lobby, a hilltop square with waterfalls",
      순서: ["hover", "wreck", "recoil", "pvp", "hotel", "glow", "motion", "aqua", "dance"],
      제목: "Technologies I have used",
      일: [
        ["Luau", "The server, UI and data saving for a Roblox game of over 100,000 lines. Files are managed with Rojo and checked with StyLua and Selene."],
        ["Java", "A Paper server plugin of about 67,000 lines. It also builds the resource pack and sends it to players, all in one plugin."],
        ["JavaScript", "Node.js programs, phone screens connected over WebSocket, and storage on Cloudflare Workers."],
        ["Python", "Measurement programs that analyze the screen with OpenCV. I also use code to build and check Blender models."],
      ],
      연락제목: "Let's talk",
      연락글: "Tell me about the problem you want to solve.",
      메일제목: "Dev team offer",
    },
  },

  // 작품마다 보는 사람에게 맞춰 달라지는 설명
  맡은일: {
    wreck: {
      roblox: "I am building all of it alone: combat, gear, the boss and the map. Swapping arms changes how you fight.",
      dev: "The server checks every hit again. In tests with a 0.25-second delay, no fair hit was thrown away.",
      client: "Gear, boss, town and island are all being built to one shared look.",
    },
    hotel: {
      roblox: "I handled planning, scripting, shop setup and release on my own. It has 244 building parts.",
      dev: "The server decides all money, placement and guest behavior. The UI was designed for phones first.",
      client: "I took this game from the first idea to public release on my own, including the shop images and products.",
    },
    aqua: {
      roblox: "I do the modeling on this team. I made the village, shops, furniture, villagers and fish, and animated the fish.",
      dev: "The models are built with Blender and Python code. Slower devices switch to lighter models.",
      client: "The whole village was made to share one look. Shops come in pieces, so they can be expanded and decorated.",
    },
    pvp: {
      roblox: "I worked on combat and balance while making different skills for each champion and a range of game modes.",
      dev: "Players install nothing. Custom screens and icons are sent through a resource pack that the server builds.",
      client: "One plugin adds the menus, skills, dungeons and currency to the server.",
    },
    hover: {
      roblox: "A project outside games, where I designed the screens and built them through to the end.",
      dev: "The PC program talks to the League client, and the phone connects over WebSocket. Records for each account are stored on Cloudflare Workers.",
      client: "There is no app to install on the phone. Scan the QR code and it opens right away.",
    },
    glow: {
      roblox: "I set the world and mood first, then added creatures and regions to match.",
      dev: "Data saving, receipts and product handling have passed automated tests. Real payments have not been tested yet.",
      client: "Two concept images set the mood, and every model was made to match them.",
    },
    recoil: {
      roblox: "This turned work done by eye into measurement. Even values close to game feel, like recoil, are handled as numbers.",
      dev: "It finds rotation from matched feature points with RANSAC and Kabsch, then refines it with optical flow. It does not read game memory or logs.",
      client: "It replaced repeated manual measurements with one button, and shows the results and graphs when it finishes.",
    },
    motion: {
      roblox: "The character twists and leans into a downward slash, and the upper body snaps back when hit. The original hit timing and animation lengths were kept.",
      dev: "The animations are made by calculating joints in Luau. An attack interrupts a pickup, and picking up while walking moves only the upper body.",
      client: "The client wanted the attacks to look like a real person fighting. I changed the body movement and kept the hit timing and animation lengths the same.",
    },
    dance: {
      roblox: "I handle animation, GUI and dance effects on this team. I put 32 dances and their stage effects into the game.",
      dev: "I set up tools that turn text or video into dance animation and upload it to Roblox. They also use numbers to find spots where arms bend unnaturally, so I can fix them.",
      client: "A full set of 32 dances, stage effects for each color, backup dancers and a crowd.",
    },
  },
};

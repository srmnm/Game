document.addEventListener('DOMContentLoaded', () => {
    const monsters = [
    { "name": "Sparky", "description": "A small, energetic creature that crackles with electricity.", "image": "https://placehold.co/220x160/F1C40F/000000?text=Sparky", "stats": { "strength": 3, "magic": 29, "dexterity": 14, "intelligence": 78, "luck": 97 }},
    { "name": "Gloomfang", "description": "A shadowy beast that lurks in the dark, its fangs dripping with venom.", "image": "https://placehold.co/220x160/8E44AD/FFFFFF?text=Gloomfang", "stats": { "strength": 31, "magic": 0, "dexterity": 28, "intelligence": 96, "luck": 24 }},
    { "name": "Rockslide", "description": "A massive golem made of enchanted stone, slow but incredibly strong.", "image": "https://placehold.co/220x160/95A5A6/000000?text=Rockslide", "stats": { "strength": 73, "magic": 97, "dexterity": 70, "intelligence": 2, "luck": 27 }},
    { "name": "Zephyr", "description": "A graceful air elemental that can summon powerful gusts of wind.", "image": "https://placehold.co/220x160/3498DB/FFFFFF?text=Zephyr", "stats": { "strength": 93, "magic": 44, "dexterity": 17, "intelligence": 11, "luck": 7 }},
    { "name": "Muddle", "description": "A small, confused-looking creature that often trips over its own feet.", "image": "https://placehold.co/220x160/2ECC71/000000?text=Muddle", "stats": { "strength": 47, "magic": 49, "dexterity": 45, "intelligence": 46, "luck": 62 }},
    { "name": "Inferno", "description": "A fiery beast that burns with the heat of a thousand suns.", "image": "https://placehold.co/220x160/E74C3C/FFFFFF?text=Inferno", "stats": { "strength": 90, "magic": 58, "dexterity": 19, "intelligence": 32, "luck": 5 }},
    { "name": "Leviathan", "description": "A colossal sea serpent that can create tidal waves with a flick of its tail.", "image": "https://placehold.co/220x160/16A085/FFFFFF?text=Leviathan", "stats": { "strength": 80, "magic": 32, "dexterity": 83, "intelligence": 69, "luck": 12 }},
    { "name": "Quake", "description": "A creature of the earth that can cause earthquakes by stomping its feet.", "image": "https://placehold.co/220x160/E67E22/000000?text=Quake", "stats": { "strength": 24, "magic": 7, "dexterity": 78, "intelligence": 9, "luck": 13 }},
    { "name": "Vortex", "description": "A swirling mass of chaotic energy that can bend reality to its will.", "image": "https://placehold.co/220x160/F1C40F/000000?text=Vortex", "stats": { "strength": 18, "magic": 10, "dexterity": 13, "intelligence": 64, "luck": 76 }},
    { "name": "Shadow", "description": "A creature of darkness that can move unseen through the shadows.", "image": "https://placehold.co/220x160/8E44AD/FFFFFF?text=Shadow", "stats": { "strength": 33, "magic": 59, "dexterity": 97, "intelligence": 77, "luck": 43 }},
    { "name": "Blaze", "description": "A creature of fire that can melt steel with its breath.", "image": "https://placehold.co/220x160/95A5A6/000000?text=Blaze", "stats": { "strength": 73, "magic": 96, "dexterity": 45, "intelligence": 83, "luck": 88 }},
    { "name": "Abyss", "description": "A creature of the void that can consume light and hope.", "image": "https://placehold.co/220x160/3498DB/FFFFFF?text=Abyss", "stats": { "strength": 83, "magic": 50, "dexterity": 44, "intelligence": 35, "luck": 8 }},
    { "name": "Titan", "description": "A giant of immense size and strength.", "image": "https://placehold.co/220x160/2ECC71/000000?text=Titan", "stats": { "strength": 17, "magic": 97, "dexterity": 76, "intelligence": 73, "luck": 77 }},
    { "name": "Cyclone", "description": "A creature of the wind that can create powerful cyclones.", "image": "https://placehold.co/220x160/E74C3C/FFFFFF?text=Cyclone", "stats": { "strength": 41, "magic": 63, "dexterity": 84, "intelligence": 84, "luck": 52 }},
    { "name": "Enigma", "description": "A creature of mystery that is difficult to understand.", "image": "https://placehold.co/220x160/16A085/FFFFFF?text=Enigma", "stats": { "strength": 82, "magic": 9, "dexterity": 38, "intelligence": 16, "luck": 61 }},
    { "name": "Ember", "description": "A small, glowing creature that is full of life.", "image": "https://placehold.co/220x160/E67E22/000000?text=Ember", "stats": { "strength": 49, "magic": 75, "dexterity": 95, "intelligence": 83, "luck": 80 }},
    { "name": "Kraken", "description": "A giant squid-like creature that lives in the depths of the ocean.", "image": "https://placehold.co/220x160/F1C40F/000000?text=Kraken", "stats": { "strength": 17, "magic": 32, "dexterity": 91, "intelligence": 40, "luck": 67 }},
    { "name": "Tremor", "description": "A creature that can cause the ground to shake.", "image": "https://placehold.co/220x160/8E44AD/FFFFFF?text=Tremor", "stats": { "strength": 71, "magic": 24, "dexterity": 26, "intelligence": 73, "luck": 12 }},
    { "name": "Maelstrom", "description": "A powerful whirlpool that can pull ships down to the depths.", "image": "https://placehold.co/220x160/95A5A6/000000?text=Maelstrom", "stats": { "strength": 90, "magic": 14, "dexterity": 38, "intelligence": 15, "luck": 30 }},
    { "name": "Phantom", "description": "A ghostly creature that can pass through walls.", "image": "https://placehold.co/220x160/3498DB/FFFFFF?text=Phantom", "stats": { "strength": 49, "magic": 61, "dexterity": 71, "intelligence": 7, "luck": 90 }},
    { "name": "Scorch", "description": "A creature that can burn its enemies to a crisp.", "image": "https://placehold.co/220x160/2ECC71/000000?text=Scorch", "stats": { "strength": 36, "magic": 26, "dexterity": 83, "intelligence": 19, "luck": 27 }},
    { "name": "Void", "description": "A creature that can create black holes.", "image": "https://placehold.co/220x160/E74C3C/FFFFFF?text=Void", "stats": { "strength": 6, "magic": 46, "dexterity": 62, "intelligence": 59, "luck": 45 }},
    { "name": "Goliath", "description": "A giant of immense size and strength.", "image": "https://placehold.co/220x160/16A085/FFFFFF?text=Goliath", "stats": { "strength": 27, "magic": 23, "dexterity": 57, "intelligence": 10, "luck": 84 }},
    { "name": "Tempest", "description": "A powerful storm that can level cities.", "image": "https://placehold.co/220x160/E67E22/000000?text=Tempest", "stats": { "strength": 80, "magic": 85, "dexterity": 8, "intelligence": 6, "luck": 42 }},
    { "name": "Mystery", "description": "A creature that is shrouded in mystery.", "image": "https://placehold.co/220x160/F1C40F/000000?text=Mystery", "stats": { "strength": 8, "magic": 11, "dexterity": 47, "intelligence": 2, "luck": 56 }},
    { "name": "Flash", "description": "A creature that can move at the speed of light.", "image": "https://placehold.co/220x160/8E44AD/FFFFFF?text=Flash", "stats": { "strength": 53, "magic": 85, "dexterity": 87, "intelligence": 49, "luck": 46 }},
    { "name": "Serpent", "description": "A giant snake-like creature.", "image": "https://placehold.co/220x160/95A5A6/000000?text=Serpent", "stats": { "strength": 19, "magic": 42, "dexterity": 27, "intelligence": 82, "luck": 20 }},
    { "name": "Avalanche", "description": "A creature that can cause the ground to slide.", "image": "https://placehold.co/220x160/3498DB/FFFFFF?text=Avalanche", "stats": { "strength": 4, "magic": 88, "dexterity": 85, "intelligence": 12, "luck": 91 }},
    { "name": "Whirlwind", "description": "A powerful whirlwind that can suck up anything in its path.", "image": "https://placehold.co/220x160/2ECC71/000000?text=Whirlwind", "stats": { "strength": 96, "magic": 11, "dexterity": 6, "intelligence": 83, "luck": 98 }},
    { "name": "Specter", "description": "A ghostly creature that can possess people.", "image": "https://placehold.co/220x160/E74C3C/FFFFFF?text=Specter", "stats": { "strength": 34, "magic": 92, "dexterity": 21, "intelligence": 28, "luck": 20 }},
    { "name": "Bolt", "description": "A creature that can shoot bolts of lightning.", "image": "https://placehold.co/220x160/16A085/FFFFFF?text=Bolt", "stats": { "strength": 61, "magic": 20, "dexterity": 27, "intelligence": 97, "luck": 39 }},
    { "name": "Hydra", "description": "A multi-headed serpent.", "image": "https://placehold.co/220x160/E67E22/000000?text=Hydra", "stats": { "strength": 61, "magic": 65, "dexterity": 43, "intelligence": 49, "luck": 59 }},
    { "name": "Colossus", "description": "A giant of immense size and strength.", "image": "https://placehold.co/220x160/F1C40F/000000?text=Colossus", "stats": { "strength": 82, "magic": 62, "dexterity": 82, "intelligence": 96, "luck": 14 }},
    { "name": "Tornado", "description": "A powerful storm that can level cities.", "image": "https://placehold.co/220x160/8E44AD/FFFFFF?text=Tornado", "stats": { "strength": 36, "magic": 94, "dexterity": 19, "intelligence": 45, "luck": 35 }},
    { "name": "Riddle", "description": "A creature that is difficult to understand.", "image": "https://placehold.co/220x160/95A5A6/000000?text=Riddle", "stats": { "strength": 25, "magic": 93, "dexterity": 43, "intelligence": 73, "luck": 62 }},
    { "name": "Glimmer", "description": "A creature that shines with a bright light.", "image": "https://placehold.co/220x160/3498DB/FFFFFF?text=Glimmer", "stats": { "strength": 26, "magic": 28, "dexterity": 13, "intelligence": 81, "luck": 63 }},
    { "name": "Dragon", "description": "A giant, winged reptile.", "image": "https://placehold.co/220x160/2ECC71/000000?text=Dragon", "stats": { "strength": 34, "magic": 31, "dexterity": 98, "intelligence": 0, "luck": 0 }},
    { "name": "Landslide", "description": "A creature that can cause the ground to slide.", "image": "https://placehold.co/220x160/E74C3C/FFFFFF?text=Landslide", "stats": { "strength": 27, "magic": 30, "dexterity": 3, "intelligence": 78, "luck": 86 }},
    { "name": "Hurricane", "description": "A powerful storm that can level cities.", "image": "https://placehold.co/220x160/16A085/FFFFFF?text=Hurricane", "stats": { "strength": 48, "magic": 84, "dexterity": 98, "intelligence": 38, "luck": 37 }},
    { "name": "Wraith", "description": "A ghostly creature that can possess people.", "image": "https://placehold.co/220x160/E67E22/000000?text=Wraith", "stats": { "strength": 28, "magic": 16, "dexterity": 26, "intelligence": 87, "luck": 82 }},
    { "name": "Shock", "description": "A creature that can shock its enemies with a powerful electric charge.", "image": "https://placehold.co/220x160/F1C40F/000000?text=Shock", "stats": { "strength": 47, "magic": 95, "dexterity": 37, "intelligence": 36, "luck": 29 }},
    { "name": "Behemoth", "description": "A giant of immense size and strength.", "image": "https://placehold.co/220x160/8E44AD/FFFFFF?text=Behemoth", "stats": { "strength": 17, "magic": 12, "dexterity": 32, "intelligence": 71, "luck": 56 }},
    { "name": "Gargantuan", "description": "A giant of immense size and strength.", "image": "https://placehold.co/220x160/95A5A6/000000?text=Gargantuan", "stats": { "strength": 8, "magic": 92, "dexterity": 16, "intelligence": 59, "luck": 19 }},
    { "name": "Typhoon", "description": "A powerful storm that can level cities.", "image": "https://placehold.co/220x160/3498DB/FFFFFF?text=Typhoon", "stats": { "strength": 59, "magic": 40, "dexterity": 65, "intelligence": 38, "luck": 95 }},
    { "name": "Puzzle", "description": "A creature that is difficult to understand.", "image": "https://placehold.co/220x160/2ECC71/000000?text=Puzzle", "stats": { "strength": 81, "magic": 25, "dexterity": 85, "intelligence": 23, "luck": 64 }},
    { "name": "Shine", "description": "A creature that shines with a bright light.", "image": "https://placehold.co/220x160/E74C3C/FFFFFF?text=Shine", "stats": { "strength": 90, "magic": 13, "dexterity": 40, "intelligence": 61, "luck": 10 }},
    { "name": "Wyrm", "description": "A giant, winged reptile.", "image": "https://placehold.co/220x160/16A085/FFFFFF?text=Wyrm", "stats": { "strength": 1, "magic": 63, "dexterity": 47, "intelligence": 49, "luck": 35 }},
    { "name": "Magnitude", "description": "A creature that can cause the ground to slide.", "image": "https://placehold.co/220x160/E67E22/000000?text=Magnitude", "stats": { "strength": 39, "magic": 51, "dexterity": 20, "intelligence": 52, "luck": 3 }},
    { "name": "Storm", "description": "A powerful storm that can level cities.", "image": "https://placehold.co/220x160/F1C40F/000000?text=Storm", "stats": { "strength": 37, "magic": 85, "dexterity": 18, "intelligence": 60, "luck": 33 }},
    { "name": "Spirit", "description": "A ghostly creature that can possess people.", "image": "https://placehold.co/220x160/8E44AD/FFFFFF?text=Spirit", "stats": { "strength": 5, "magic": 46, "dexterity": 57, "intelligence": 2, "luck": 41 }}
];

    let playerDeck = [];
    let computerDeck = [];
    let playerCard;
    let computerCard;

    const playerCardElement = document.getElementById('player-card');
    const computerCardElement = document.getElementById('computer-card');
    const messageArea = document.getElementById('message-area');
    const viewCardsBtn = document.getElementById('view-cards-btn');
    const cardViewer = document.getElementById('card-viewer');
    const cardViewerContent = document.getElementById('card-viewer-content');
    const closeViewerBtn = document.getElementById('close-viewer-btn');

    function startGame() {
        const fullDeck = [...monsters];
        shuffleDeck(fullDeck);
        playerDeck = fullDeck.slice(0, fullDeck.length / 2);
        computerDeck = fullDeck.slice(fullDeck.length / 2);
        updateCardCounts();
        nextRound();
    }

    function shuffleDeck(deck) {
        for (let i = deck.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [deck[i], deck[j]] = [deck[j], deck[i]];
        }
    }

    function nextRound() {
        if (playerDeck.length === 0) {
            endGame('Computer');
            return;
        }
        if (computerDeck.length === 0) {
            endGame('Player');
            return;
        }

        playerCard = playerDeck[Math.floor(Math.random() * playerDeck.length)];
        computerCard = computerDeck[Math.floor(Math.random() * computerDeck.length)];

        displayPlayerCard(playerCard);
        clearComputerCard();
        messageArea.textContent = 'Choose a stat to fight!';
    }

    function displayPlayerCard(card) {
        playerCardElement.innerHTML = `
            <img src="${card.image}" alt="${card.name}">
            <h3>${card.name}</h3>
            <p>${card.description}</p>
            <div class="stats">
                <p class="stat" data-stat="strength">Strength: ${card.stats.strength}</p>
                <p class="stat" data-stat="magic">Magic: ${card.stats.magic}</p>
                <p class="stat" data-stat="dexterity">Dexterity: ${card.stats.dexterity}</p>
                <p class="stat" data-stat="intelligence">Intelligence: ${card.stats.intelligence}</p>
                <p class="stat" data-stat="luck">Luck: ${card.stats.luck}</p>
            </div>
        `;
        playerCardElement.querySelectorAll('.stat').forEach(statElement => {
            statElement.addEventListener('click', () => fight(statElement.dataset.stat));
        });
    }

    function displayComputerCard(card) {
        computerCardElement.innerHTML = `
            <img src="${card.image}" alt="${card.name}">
            <h3>${card.name}</h3>
            <p>${card.description}</p>
            <div class="stats">
                <p>Strength: ${card.stats.strength}</p>
                <p>Magic: ${card.stats.magic}</p>
                <p>Dexterity: ${card.stats.dexterity}</p>
                <p>Intelligence: ${card.stats.intelligence}</p>
                <p>Luck: ${card.stats.luck}</p>
            </div>
        `;
    }

    function clearComputerCard() {
        computerCardElement.innerHTML = '';
    }

    function fight(stat) {
        displayComputerCard(computerCard);

        const playerStat = playerCard.stats[stat];
        const computerStat = computerCard.stats[stat];

        let message = `Player chose ${stat.toUpperCase()}: ${playerStat} vs Computer's ${computerStat}. `;

        if (playerStat > computerStat) {
            message += 'Player wins the round!';
            playerDeck.push(computerCard);
            computerDeck = computerDeck.filter(card => card !== computerCard);
        } else if (computerStat > playerStat) {
            message += 'Computer wins the round!';
            computerDeck.push(playerCard);
            playerDeck = playerDeck.filter(card => card !== playerCard);
        } else {
            message += "It's a draw!";
        }

        messageArea.textContent = message;
        updateCardCounts();

        setTimeout(nextRound, 3000);
    }

    function updateCardCounts() {
        document.querySelector('#player-area h2').textContent = `Player (${playerDeck.length} cards)`;
        document.querySelector('#computer-area h2').textContent = `Computer (${computerDeck.length} cards)`;
    }

    function endGame(winner) {
        messageArea.textContent = `${winner} wins the game!`;
    }

    function showPlayerCards() {
        cardViewer.style.display = 'block';
        cardViewerContent.innerHTML = '';
        playerDeck.forEach(card => {
            const cardElement = document.createElement('div');
            cardElement.classList.add('card');
            cardElement.innerHTML = `
                <img src="${card.image}" alt="${card.name}">
                <h3>${card.name}</h3>
                <p>${card.description}</p>
                 <div class="stats">
                    <p>Strength: ${card.stats.strength}</p>
                    <p>Magic: ${card.stats.magic}</p>
                    <p>Dexterity: ${card.stats.dexterity}</p>
                    <p>Intelligence: ${card.stats.intelligence}</p>
                    <p>Luck: ${card.stats.luck}</p>
                </div>
            `;
            cardViewerContent.appendChild(cardElement);
        });
    }

    function hidePlayerCards() {
        cardViewer.style.display = 'none';
    }



    viewCardsBtn.addEventListener('click', showPlayerCards);
    closeViewerBtn.addEventListener('click', hidePlayerCards);

    startGame();
});

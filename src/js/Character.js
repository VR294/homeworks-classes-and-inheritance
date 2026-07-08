class Character {
    constructor(name, type) {
        const types = [
            'Bowman',
            'Swordsman',
            'Magician',
            'Undead',
            'Zombie',
            'Daemon'
        ];

        if (typeof name !== 'string' || name.length < 2 || name.length > 10) {
            throw new Error('Некорректное имя');
        }

        if (!types.includes(type)) {
            throw new Error('Invalid type');
        }

        this.name = name;
        this.type = type;
        this.health = 100;
        this.level = 1;
    }
}

export default Character;
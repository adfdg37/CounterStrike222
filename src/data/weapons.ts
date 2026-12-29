export type Weapon = {
  name: string;
  type: string;
  price: string;
  damage: string;
  fireRate: string;
  magazine: string;
  note: string;
};

export const WEAPONS: Weapon[] = [
  {
    name: 'AK-47',
    type: 'Штурмовая винтовка · T',
    price: '2700 $',
    damage: '36 урона',
    fireRate: '600 в/мин',
    magazine: '30 патронов',
    note: 'Хедшот убивает с любого расстояния даже в шлеме. Король винтовок в руках террористов.',
  },
  {
    name: 'AWP',
    type: 'Снайперская винтовка',
    price: '4750 $',
    damage: '115 урона',
    fireRate: '41 в/мин',
    magazine: '10 патронов',
    note: 'Один выстрел — одна жизнь. Оружие, вокруг которого строятся целые тактические схемы.',
  },
  {
    name: 'M4A4',
    type: 'Штурмовая винтовка · CT',
    price: '3100 $',
    damage: '33 урона',
    fireRate: '666 в/мин',
    magazine: '30 патронов',
    note: 'Стабильная и предсказуемая винтовка спецназа. Отличный контроль отдачи на дистанции.',
  },
  {
    name: 'USP-S',
    type: 'Пистолет · CT',
    price: '200 $',
    damage: '35 урона',
    fireRate: '352 в/мин',
    magazine: '12 патронов',
    note: 'Бесшумный пистолет с точным хедшотом. Стартовый выбор контр-террористов в пистолетном раунде.',
  },
];

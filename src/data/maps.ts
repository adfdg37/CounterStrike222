import dustImage from '@/assets/images/map-dust2.jpg';
import mirageImage from '@/assets/images/map-mirage.jpg';
import infernoImage from '@/assets/images/map-inferno.jpg';
import nukeImage from '@/assets/images/map-nuke.jpg';

export type GameMap = {
  name: string;
  image: string;
  imageAlt: string;
  description: string;
};

export const GAME_MAPS: GameMap[] = [
  {
    name: 'Dust II',
    image: dustImage,
    imageAlt: 'Пустынный форт с песчаными стенами — атмосфера карты Dust II',
    description:
      'Самая узнаваемая карта в истории серии. Длинный проход на A, тёмный коридор «Тёмное» и открытый центр — здесь новичок становится ветераном.',
  },
  {
    name: 'Mirage',
    image: mirageImage,
    imageAlt: 'Марокканская архитектура с узкими улочками — атмосфера карты Mirage',
    description:
      'Марокканский город с узкими улочками. AWP на центре решает темп игры, а от результатов сплитов на A и B зависит каждый раунд.',
  },
  {
    name: 'Inferno',
    image: infernoImage,
    imageAlt: 'Итальянская деревня с брусчаткой и старыми стенами — атмосфера карты Inferno',
    description:
      'Итальянская деревня с узкой брусчаткой. Банан под гранаты, апарты на B и битва за контроль центра — карта для команд, которые играют в тактику.',
  },
  {
    name: 'Nuke',
    image: nukeImage,
    imageAlt: 'АЭС с градирнями — атмосфера карты Nuke',
    description:
      'Атомная станция с вертикальной структурой: верхний и нижний ярусы, люк с сиреной и рейды на рампу. Одна из самых сложных карт для защиты.',
  },
];

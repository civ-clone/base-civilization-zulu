import Zulu from './Zulu';
import Attribute from '@civ-clone/core-civilization/Attribute';
import { instance as attributeRegistryInstance } from '@civ-clone/core-civilization/AttributeRegistry';

Object.entries({
  people: 'Zulu',
  nation: 'Zulus',
  colors: ['#1B1B1B', '#F2E8D5'],
}).forEach(([name, value]: [string, any]): void =>
  attributeRegistryInstance.register(new Attribute(Zulu, name, value))
);

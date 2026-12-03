// Every package of the family: the site takes its page from the readme of its repository.
export const owner = 'EugeneErg';

export const groups = [
  {
    title: 'Core',
    packages: [
      { slug: 'collections', repo: 'Collections', name: 'eugeneerg/collections', summary: 'ImmutableList, ImmutableMap, ImmutableSet: element types checked at runtime and by PHPStan.' },
    ],
  },
  {
    title: 'Frameworks',
    packages: [
      { slug: 'symfony', repo: 'collections-symfony', name: 'eugeneerg/collections-symfony', summary: 'Symfony Serializer builds collections from JSON; dump() shows their elements.' },
    ],
  },
];

export const packages = groups.flatMap((group) => group.packages);

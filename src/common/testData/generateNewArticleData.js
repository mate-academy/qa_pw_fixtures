import { faker } from '@faker-js/faker';

export function generateNewArticleData(logger, tagNumber = 0) {
  console.log('LOGGER IN GENERATOR:', logger?.constructor?.name);
  console.log('DEBUG IN GENERATOR:', typeof logger?.debug);
  const tags = Array.from({ length: tagNumber }, () => faker.lorem.word());

  const article = {
    title: faker.lorem.words(),
    description: faker.lorem.sentence(4),
    text: faker.lorem.sentences(2),
    tags,
  };

  logger.debug(`Generated new article: ${(article)}`);

  return article;
}

export function generateNewTitle () {
  let newTitle = faker.lorem.word();

  return newTitle;
}

export function generateNewDescription () {
  let newDescription = faker.lorem.sentence();

  return newDescription;
}

export function generateNewText () {
  let newText = faker.lorem.paragraph();

  return newText;
}

export function generateTag () {
  let tag = faker.lorem.word();

  return tag;
}

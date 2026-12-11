import { test } from '../_fixtures/fixtures';
import { generateNewUserData } from '../../src/common/testData/generateNewUserData';
import { signUpUser } from '../../src/ui/actions/auth/signUpUser';
import { createNewArticle } from '../../src/ui/actions/article/createNewArticle';

test.beforeEach(async ({ page, logger }) => {
  const user = generateNewUserData(logger);
   await signUpUser(page, user);
});

test('Creat an article with required fields', async ({page, homePage, createArticlePage, viewArticlePage, articleWithoutTags}) => {
  await createNewArticle({page, homePage, createArticlePage, viewArticlePage}, articleWithoutTags);
});

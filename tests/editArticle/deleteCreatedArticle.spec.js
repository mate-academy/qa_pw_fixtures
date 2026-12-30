import { test } from '../_fixtures/fixtures';
import { signUpUser } from '../../src/ui/actions/auth/signUpUser';
import { createNewArticle } from '../../src/ui/actions/article/createNewArticle';




test.beforeEach(async ({ page, user, articleWithTwoTags }) => {
  await signUpUser(page, user);
  await createNewArticle(page, articleWithTwoTags);
});


test('Delete the existing article', 
  async ({ viewArticlePage, homePage }) => {
  await viewArticlePage.deleteArticle();
  await homePage.assertYourFeedTabIsVisible();
});

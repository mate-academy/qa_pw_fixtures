import { test } from '../_fixtures/fixtures';
import { signUpUser } from '../../src/ui/actions/auth/signUpUser';
import { createNewArticle } from '../../src/ui/actions/article/createNewArticle';



test.beforeEach(async ({ page, user, articleWithOneTag }) => {
  await signUpUser(page, user);
  await createNewArticle(page, articleWithOneTag);
});


test('Remove an article tag for the existing article with tag', 
  async ({ page, viewArticlePage, editArticlePage }) => {
  await viewArticlePage.clickEditArticleButton();
  await page.waitForURL(/\/editor\//);
  await editArticlePage.removeArticleTag();
  await editArticlePage.clickUpdateArticleButton();
  await page.waitForURL(/\/article\//);
  // After update the page may show the old title until reload
  await page.reload();
  await viewArticlePage.assertTagsAreHidden();
});

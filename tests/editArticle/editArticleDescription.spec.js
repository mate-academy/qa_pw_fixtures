import { test } from '../_fixtures/fixtures';
import { signUpUser } from '../../src/ui/actions/auth/signUpUser';
import { createNewArticle } from '../../src/ui/actions/article/createNewArticle';


test.beforeEach(async ({ page, user, articleWithoutTags }) => {
  await signUpUser(page, user);
  await createNewArticle(page, articleWithoutTags);
});


test('Edit the article description for the existing article', 
  async ({ page, viewArticlePage, editArticlePage, articleWithoutTags }) => {
  const newDesc = articleWithoutTags.description + ' Edited description';
  await viewArticlePage.clickEditArticleButton();
  await page.waitForURL(/\/editor\//);
  await editArticlePage.editDescriptionField(
    articleWithoutTags.description, newDesc
  );
  await editArticlePage.clickUpdateArticleButton();
  await page.waitForURL(/\/article\//);
  // After update the page may show the old title until reload
  await page.reload();
  await viewArticlePage.clickEditArticleButton();
  await page.waitForURL(/\/editor\//);
  await editArticlePage.assertDescriptionFieldValue(newDesc);
});

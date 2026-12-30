import { test } from '../_fixtures/fixtures';
import { signUpUser } from '../../src/ui/actions/auth/signUpUser';
import { createNewArticle } from '../../src/ui/actions/article/createNewArticle';

test.beforeEach(async ({ page, user, articleWithoutTags }) => {
  await signUpUser(page, user);
  await createNewArticle(page, articleWithoutTags);
});


test('Edit the article title for the existing article', async ({
   page, 
   articleWithoutTags, 
   viewArticlePage,
  editArticlePage }) => {
  const newTitle = articleWithoutTags.title + ' Edited';
  await viewArticlePage.clickEditArticleButton();
  await page.waitForURL(/\/editor\//);
  await editArticlePage.editTitleField(articleWithoutTags.title, newTitle);
  await editArticlePage.clickUpdateArticleButton();
  await page.waitForURL(/\/article\//);
  // After update the page may show the old title until reload
  await page.reload();
  await viewArticlePage.assertArticleTitleIsVisible(newTitle);
});

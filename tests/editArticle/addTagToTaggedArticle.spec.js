import { test } from '../_fixtures/fixtures';
import { signUpUser } from '../../src/ui/actions/auth/signUpUser';
import { createNewArticle } from '../../src/ui/actions/article/createNewArticle';


test.beforeEach(async ({ page, user, articleWithOneTag }) => {

  await signUpUser(page, user);
  await createNewArticle(page, articleWithOneTag);
});


test('Add the tag for the existing article with tags', 
  async ({ page, viewArticlePage, editArticlePage, articleWithOneTag }) => {
  await viewArticlePage.clickEditArticleButton();
  await page.waitForURL(/\/editor\//);
  await editArticlePage.fillTagsField(['newTag']);
  await editArticlePage.clickUpdateArticleButton();
  await page.waitForURL(/\/article\//);
  // After update the page may show the old title until reload
  await page.reload();
  await viewArticlePage.assertTagsIsVisisble('newTag');
  await viewArticlePage.assertTagsIsVisisble(articleWithOneTag.tags[0]);
});

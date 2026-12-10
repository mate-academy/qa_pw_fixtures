import { test } from '@playwright/test';

export async function editArticle(viewArticlePage, editArticlePage, article) {
  await test.step(`Open the article editor`, async () => {
    await viewArticlePage.clickEditArticleButton();
  });

  await test.step(`Enter the new article title`, async () => {
    await editArticlePage.fillTitleField(article.title);
  });

  await test.step(`Enter the new article description`, async () => {
    await editArticlePage.fillDescriptionField(article.description);
  });

  await test.step(`Enter the new article text`, async () => {
    await editArticlePage.fillTextField(article.text);
  });

  await test.step(`Remove the old tags`, async () => {
    await editArticlePage.deleteAllTags();
  });

  for (const tag of article.tags) {
    await test.step(`Add the '${tag}' tag`, async () => {
      await editArticlePage.fillTagField(tag);
    });
  }

  await test.step(`Save the article changes`, async () => {
    await editArticlePage.clickUpdateArticleButton();
  });
}

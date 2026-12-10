import { test } from '@playwright/test';

export async function createNewArticle(
  homePage,
  createArticlePage,
  viewArticlePage,
  article,
) {
  await test.step(`Open the 'New Article' page`, async () => {
    await homePage.clickNewArticleLink();
  });

  await test.step(`Enter the article title`, async () => {
    await createArticlePage.fillTitleField(article.title);
  });

  await test.step(`Enter the article description`, async () => {
    await createArticlePage.fillDescriptionField(article.description);
  });

  await test.step(`Enter the article text`, async () => {
    await createArticlePage.fillTextField(article.text);
  });

  for (const tag of article.tags) {
    await test.step(`Add the '${tag}' tag`, async () => {
      await createArticlePage.fillTagField(tag);
    });
  }

  await test.step(`Publish the article`, async () => {
    await createArticlePage.clickPublishArticleButton();
  });

  await test.step(`Check the article page is opened`, async () => {
    await viewArticlePage.assertArticlePageIsOpened();
  });
}

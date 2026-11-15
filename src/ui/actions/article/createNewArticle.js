import { test } from '../../../../tests/_fixtures/fixtures.js';


export async function createNewArticle ( { page, homePage, createArticlePage, viewArticlePage }, article) {
    await test.step (`Create new article`, async () => {
    await homePage.clickNewArticleLink();

    await createArticlePage.fillTitleField(article.title);
    await createArticlePage.fillDescriptionField(article.description);
    await createArticlePage.fillTextField(article.text);
    
    if (article.tags.length > 0) {
        for (const tag of article.tags) {
            await createArticlePage.fillTagsField(tag);
            await page.keyboard.press('Enter');
        }
    }
    await createArticlePage.clickPublishArticleButton();
    
    await viewArticlePage.assertArticleTitleIsVisible(article.title);
    await viewArticlePage.assertArticleTextIsVisible(article.text);
    })
}
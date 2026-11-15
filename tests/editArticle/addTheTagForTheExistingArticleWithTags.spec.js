import { test } from '../_fixtures/fixtures';
import { signUpUser } from '../../src/ui/actions/auth/signUpUser';
import { createNewArticle } from '../../src/ui/actions/article/createNewArticle';
import { generateNewUserData } from '../../src/common/testData/generateNewUserData';
import { generateTag } from '../../src/common/testData/generateNewArticleData';
import { reloadPage } from '../../src/ui/actions/article/waitForUrlAndReloadHelpers';


test.beforeEach(async ({page, logger, articleWithOneTag, homePage, createArticlePage, viewArticlePage}) => {

    const user = generateNewUserData(logger);
    await signUpUser(page, user);

    await createNewArticle({page, homePage, createArticlePage, viewArticlePage}, articleWithOneTag);
});

test('Add tag for the article with tags', async ({page, editArticlePage, viewArticlePage}) => {
    const tag = generateTag();
    
    await viewArticlePage.openEditor();
    await editArticlePage.addNewTag(tag);
    await editArticlePage.updateArticle();
    await reloadPage(page);
    await viewArticlePage.assertNewTagHasCorrectText(tag);
})
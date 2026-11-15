import { test} from '../_fixtures/fixtures';
import { signUpUser } from '../../src/ui/actions/auth/signUpUser';
import { generateNewUserData } from '../../src/common/testData/generateNewUserData';
import { createNewArticle } from '../../src/ui/actions/article/createNewArticle';


test.beforeEach(async ({page, logger, articleWithOneTag, homePage, createArticlePage, viewArticlePage}) => {
    const user = generateNewUserData(logger);

    await signUpUser(page, user);
    await createNewArticle({page, homePage, createArticlePage, viewArticlePage}, articleWithOneTag);
});

test('Remove tag for the article with tags', async ({page, editArticlePage, viewArticlePage}) => {
    
    await viewArticlePage.openEditor();
    await editArticlePage.deleteTag();
    await page.keyboard.press('Enter');
    await editArticlePage.updateArticle();
    await page.waitForURL('**/article/**');
    await page.reload();
    await viewArticlePage.assertTagisDeleted();
})
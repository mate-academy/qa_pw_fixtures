import { test} from '../_fixtures/fixtures';
import { signUpUser } from '../../src/ui/actions/auth/signUpUser';
import { generateNewUserData } from '../../src/common/testData/generateNewUserData';
import { generateNewTitle } from '../../src/common/testData/generateNewArticleData';
import { reloadPage } from '../../src/ui/actions/article/waitForUrlAndReloadHelpers';
import { createNewArticle } from '../../src/ui/actions/article/createNewArticle';

test.beforeEach (async ({page, logger, articleWithoutTags, homePage, createArticlePage, viewArticlePage}) => {
    const user = generateNewUserData(logger);
    
    await signUpUser(page, user);
    await createNewArticle({page, homePage, createArticlePage, viewArticlePage}, articleWithoutTags);
});

test('Edit the article title', async ( {page, viewArticlePage, editArticlePage} ) => {
    const newTitle = generateNewTitle();

    await viewArticlePage.openEditor();
    await editArticlePage.editTitleField(newTitle);
    await editArticlePage.assertTitleEdited(newTitle);
    await editArticlePage.updateArticle();
    await reloadPage(page);
    await viewArticlePage.assertArticleTitleIsVisible(newTitle);
});

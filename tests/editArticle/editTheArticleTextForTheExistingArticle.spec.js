import { test} from '../_fixtures/fixtures';
import { signUpUser } from '../../src/ui/actions/auth/signUpUser';
import { generateNewUserData } from '../../src/common/testData/generateNewUserData';
import { generateNewText } from '../../src/common/testData/generateNewArticleData';
import { reloadPage } from '../../src/ui/actions/article/waitForUrlAndReloadHelpers';
import { createNewArticle } from '../../src/ui/actions/article/createNewArticle';

test.beforeEach(async ({page, logger, articleWithoutTags, homePage, createArticlePage, viewArticlePage}) => {
    const user = generateNewUserData(logger);

    await signUpUser(page, user);
    await createNewArticle({page, homePage, createArticlePage, viewArticlePage},  articleWithoutTags);
});

test('Edit the article text', async ({page, viewArticlePage, editArticlePage}) => {
    const newText = generateNewText();
    
    await viewArticlePage.openEditor();
    await editArticlePage.editTextField(newText);
    await editArticlePage.assertTextEdited(newText);
    await editArticlePage.updateArticle();
    await reloadPage(page);
    await viewArticlePage.assertArticleTextIsVisible(newText);
})
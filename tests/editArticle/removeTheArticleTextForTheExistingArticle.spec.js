import { test} from '../_fixtures/fixtures';
import { signUpUser } from '../../src/ui/actions/auth/signUpUser';
import { generateNewUserData } from '../../src/common/testData/generateNewUserData';
import { BODY_CANNOT_BE_EMPTY } from '../../src/ui/constants/articleErrorMessages';
import { createNewArticle } from '../../src/ui/actions/article/createNewArticle';


test.beforeEach(async ({page, logger, articleWithoutTags, homePage, createArticlePage, viewArticlePage}) => {
    const user = generateNewUserData(logger);

    await signUpUser(page, user);
    await createNewArticle({page, homePage, createArticlePage, viewArticlePage}, articleWithoutTags);
});

test('Remove the article text', async ({viewArticlePage, editArticlePage}) => {
    const newText = '';

    await viewArticlePage.openEditor();
    await editArticlePage.editTextField(newText);
    await editArticlePage.assertTextEdited(newText);
    await editArticlePage.updateArticle();
    await editArticlePage.assertErrorWhenTextIsEmpty(BODY_CANNOT_BE_EMPTY);
})
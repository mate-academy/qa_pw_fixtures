import { test} from '../_fixtures/fixtures';
import { signUpUser } from '../../src/ui/actions/auth/signUpUser';
import { generateNewUserData } from '../../src/common/testData/generateNewUserData';
import { TITLE_CANNOT_BE_EMPTY } from '../../src/ui/constants/articleErrorMessages';
import { createNewArticle } from '../../src/ui/actions/article/createNewArticle';

test.beforeEach(async ({page, logger, articleWithOneTag}) => {
    const user = generateNewUserData(logger);

    await signUpUser(page, user);
    await createNewArticle(page, articleWithOneTag);
});

test('Remove all required fields for the article', async ({viewArticlePage, editArticlePage}) => {
    const newTitle = '';
    const newDescr = '';
    const newText = '';

    await viewArticlePage.openEditor();
    await editArticlePage.editTitleField(newTitle);
    await editArticlePage.assertTitleEdited(newTitle);
    await editArticlePage.editDescriptionField(newDescr);
    await editArticlePage.assertDescriptionEdited(newDescr);
    await editArticlePage.editTextField(newText);
    await editArticlePage.assertTextEdited(newText);
    await editArticlePage.updateArticle();
    await editArticlePage.assertErrorWhenTitleIsEmpty(TITLE_CANNOT_BE_EMPTY);
})
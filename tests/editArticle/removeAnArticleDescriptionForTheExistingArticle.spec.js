import { test} from '../_fixtures/fixtures';
import { signUpUser } from '../../src/ui/actions/auth/signUpUser';
import { generateNewUserData } from '../../src/common/testData/generateNewUserData';
import { DESCRIPTION_CANNOT_BE_EMPTY } from '../../src/ui/constants/articleErrorMessages';
import { createNewArticle } from '../../src/ui/actions/article/createNewArticle';

test.beforeEach(async ({page, logger, articleWithOneTag, homePage, createArticlePage, viewArticlePage}) => {
    const user = generateNewUserData(logger);

    await signUpUser(page, user);
    await createNewArticle({page, homePage, createArticlePage, viewArticlePage}, articleWithOneTag);
});

test('Remove article description', async ({viewArticlePage, editArticlePage}) => {
    const newDescription = '';

    await viewArticlePage.openEditor();
    await editArticlePage.editDescriptionField(newDescription);
    await editArticlePage.assertDescriptionEdited(newDescription);
    await editArticlePage.updateArticle();
    await editArticlePage
    .assertErrorWhenDescrIsEmpty(DESCRIPTION_CANNOT_BE_EMPTY);
})
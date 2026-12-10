import { test } from '../_fixtures/fixtures';
import { signUpUser } from '../../src/ui/actions/auth/signUpUser';
import { TITLE_CANNOT_BE_EMPTY } from '../../src/ui/constants/articleErrorMessages';

test.beforeEach(async ({ page, user }) => {
  await test.step(`Sign up a new user`, async () => {
    await signUpUser(page, user);
  });
});

test('Create an article without required fields', async ({
  homePage,
  createArticlePage,
}) => {
  await test.step(`Click the 'New Article' link`, async () => {
    await homePage.clickNewArticleLink();
  });

  await test.step(`Click the 'Publish Article' button`, async () => {
    await createArticlePage.clickPublishArticleButton();
  });

  await test.step(`Check the error message`, async () => {
    await createArticlePage.assertErrorMessageContainsText(
      TITLE_CANNOT_BE_EMPTY,
    );
  });
});

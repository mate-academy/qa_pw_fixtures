import { test } from '../_fixtures/fixtures';
import { signUpUser } from '../../src/ui/actions/auth/signUpUser';

test.beforeEach(async ({ page, user }) => {
  await test.step(`Sign up a new user`, async () => {
    await signUpUser(page, user);
  });
});

test('Create an article with required fields', async ({
  homePage,
  createArticlePage,
  viewArticlePage,
  articleWithoutTags,
}) => {
  await test.step(`Click the 'New Article' link`, async () => {
    await homePage.clickNewArticleLink();
  });

  await test.step(`Fill the 'Title' field`, async () => {
    await createArticlePage.fillTitleField(articleWithoutTags.title);
  });

  await test.step(`Fill the 'Description' field`, async () => {
    await createArticlePage.fillDescriptionField(
      articleWithoutTags.description,
    );
  });

  await test.step(`Fill the 'Text' field`, async () => {
    await createArticlePage.fillTextField(articleWithoutTags.text);
  });

  await test.step(`Click the 'Publish Article' button`, async () => {
    await createArticlePage.clickPublishArticleButton();
  });

  await test.step(`Check the article title`, async () => {
    await viewArticlePage.assertArticleTitleIsVisible(articleWithoutTags.title);
  });

  await test.step(`Check the article text`, async () => {
    await viewArticlePage.assertArticleTextIsVisible(articleWithoutTags.text);
  });
});

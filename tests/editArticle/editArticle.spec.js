import { test } from '../_fixtures/fixtures';
import { generateNewArticleData } from '../../src/common/testData/generateNewArticleData';
import { signUpUser } from '../../src/ui/actions/auth/signUpUser';
import { createNewArticle } from '../../src/ui/actions/article/createNewArticle';
import { editArticle } from '../../src/ui/actions/article/editArticle';
import {
  DESCRIPTION_CANNOT_BE_EMPTY,
  TEXT_CANNOT_BE_EMPTY,
  TITLE_CANNOT_BE_EMPTY,
} from '../../src/ui/constants/articleErrorMessages';

test.beforeEach(async ({ page, user }) => {
  await test.step(`Sign up a new user`, async () => {
    await signUpUser(page, user);
  });
});

test('Edit an article title', async ({
  homePage,
  createArticlePage,
  viewArticlePage,
  editArticlePage,
  articleWithoutTags,
}) => {
  await test.step(`Create the article`, async () => {
    await createNewArticle(
      homePage,
      createArticlePage,
      viewArticlePage,
      articleWithoutTags,
    );
  });

  articleWithoutTags.title = 'New article title';
  await test.step(`Update the article`, async () => {
    await editArticle(viewArticlePage, editArticlePage, articleWithoutTags);
  });
  await test.step(`Reload the page after update`, async () => {
    await viewArticlePage.reloadPageAfterUpdate();
  });

  await test.step(`Check the article title`, async () => {
    await viewArticlePage.assertArticleTitleIsVisible('New article title');
  });
});

test('Edit an article description', async ({
  homePage,
  createArticlePage,
  viewArticlePage,
  editArticlePage,
  articleWithoutTags,
}) => {
  await test.step(`Create the article`, async () => {
    await createNewArticle(
      homePage,
      createArticlePage,
      viewArticlePage,
      articleWithoutTags,
    );
  });

  articleWithoutTags.description = 'New article description';
  await test.step(`Update the article`, async () => {
    await editArticle(viewArticlePage, editArticlePage, articleWithoutTags);
  });
  await test.step(`Reload the page after update`, async () => {
    await viewArticlePage.reloadPageAfterUpdate();
  });

  await test.step(`Open the article editor`, async () => {
    await viewArticlePage.clickEditArticleButton();
  });
  await test.step(`Check the article description`, async () => {
    await editArticlePage.assertDescriptionFieldHasValue(
      'New article description',
    );
  });
});

test('Edit an article text', async ({
  homePage,
  createArticlePage,
  viewArticlePage,
  editArticlePage,
  articleWithoutTags,
}) => {
  await test.step(`Create the article`, async () => {
    await createNewArticle(
      homePage,
      createArticlePage,
      viewArticlePage,
      articleWithoutTags,
    );
  });

  articleWithoutTags.text = 'New article text';
  await test.step(`Update the article`, async () => {
    await editArticle(viewArticlePage, editArticlePage, articleWithoutTags);
  });
  await test.step(`Reload the page after update`, async () => {
    await viewArticlePage.reloadPageAfterUpdate();
  });

  await test.step(`Check the article text`, async () => {
    await viewArticlePage.assertArticleTextIsVisible('New article text');
  });
});

test('Add a tag to an article without tags', async ({
  homePage,
  createArticlePage,
  viewArticlePage,
  editArticlePage,
  articleWithoutTags,
}) => {
  await test.step(`Create the article`, async () => {
    await createNewArticle(
      homePage,
      createArticlePage,
      viewArticlePage,
      articleWithoutTags,
    );
  });

  articleWithoutTags.tags = ['newtag'];
  await test.step(`Update the article`, async () => {
    await editArticle(viewArticlePage, editArticlePage, articleWithoutTags);
  });
  await test.step(`Reload the page after update`, async () => {
    await viewArticlePage.reloadPageAfterUpdate();
  });

  await test.step(`Check the 'newtag' tag is shown`, async () => {
    await viewArticlePage.assertArticleTagIsVisible('newtag');
  });
});

test('Add a tag to an article with tags', async ({
  homePage,
  createArticlePage,
  viewArticlePage,
  editArticlePage,
  articleWithOneTag,
}) => {
  const oldTag = articleWithOneTag.tags[0];
  await test.step(`Create the article`, async () => {
    await createNewArticle(
      homePage,
      createArticlePage,
      viewArticlePage,
      articleWithOneTag,
    );
  });

  articleWithOneTag.tags = [oldTag, 'newtag'];
  await test.step(`Update the article`, async () => {
    await editArticle(viewArticlePage, editArticlePage, articleWithOneTag);
  });
  await test.step(`Reload the page after update`, async () => {
    await viewArticlePage.reloadPageAfterUpdate();
  });

  await test.step(`Check the '${oldTag}' tag is shown`, async () => {
    await viewArticlePage.assertArticleTagIsVisible(oldTag);
  });
  await test.step(`Check the 'newtag' tag is shown`, async () => {
    await viewArticlePage.assertArticleTagIsVisible('newtag');
  });
});

test('Remove a tag from an article with tags', async ({
  homePage,
  createArticlePage,
  viewArticlePage,
  editArticlePage,
  articleWithTwoTags,
}) => {
  const firstTag = articleWithTwoTags.tags[0];
  const secondTag = articleWithTwoTags.tags[1];
  await test.step(`Create the article`, async () => {
    await createNewArticle(
      homePage,
      createArticlePage,
      viewArticlePage,
      articleWithTwoTags,
    );
  });

  articleWithTwoTags.tags = [firstTag];
  await test.step(`Update the article`, async () => {
    await editArticle(viewArticlePage, editArticlePage, articleWithTwoTags);
  });
  await test.step(`Reload the page after update`, async () => {
    await viewArticlePage.reloadPageAfterUpdate();
  });

  await test.step(`Check the '${firstTag}' tag is shown`, async () => {
    await viewArticlePage.assertArticleTagIsVisible(firstTag);
  });
  await test.step(`Check the '${secondTag}' tag is not shown`, async () => {
    await viewArticlePage.assertArticleTagIsNotVisible(secondTag);
  });
});

test('Remove all tags from an article', async ({
  homePage,
  createArticlePage,
  viewArticlePage,
  editArticlePage,
  articleWithTwoTags,
}) => {
  const firstTag = articleWithTwoTags.tags[0];
  const secondTag = articleWithTwoTags.tags[1];
  await test.step(`Create the article`, async () => {
    await createNewArticle(
      homePage,
      createArticlePage,
      viewArticlePage,
      articleWithTwoTags,
    );
  });

  articleWithTwoTags.tags = [];
  await test.step(`Update the article`, async () => {
    await editArticle(viewArticlePage, editArticlePage, articleWithTwoTags);
  });
  await test.step(`Reload the page after update`, async () => {
    await viewArticlePage.reloadPageAfterUpdate();
  });

  await test.step(`Check the article title`, async () => {
    await viewArticlePage.assertArticleTitleIsVisible(articleWithTwoTags.title);
  });
  await test.step(`Check the '${firstTag}' tag is not shown`, async () => {
    await viewArticlePage.assertArticleTagIsNotVisible(firstTag);
  });
  await test.step(`Check the '${secondTag}' tag is not shown`, async () => {
    await viewArticlePage.assertArticleTagIsNotVisible(secondTag);
  });
});

test('Edit all article fields at once', async ({
  homePage,
  createArticlePage,
  viewArticlePage,
  editArticlePage,
  articleWithOneTag,
  logger,
}) => {
  const newArticle = generateNewArticleData(logger, 1);
  await test.step(`Create the article`, async () => {
    await createNewArticle(
      homePage,
      createArticlePage,
      viewArticlePage,
      articleWithOneTag,
    );
  });

  await test.step(`Update the article`, async () => {
    await editArticle(viewArticlePage, editArticlePage, newArticle);
  });
  await test.step(`Reload the page after update`, async () => {
    await viewArticlePage.reloadPageAfterUpdate();
  });

  await test.step(`Check the article title`, async () => {
    await viewArticlePage.assertArticleTitleIsVisible(newArticle.title);
  });
  await test.step(`Check the article text`, async () => {
    await viewArticlePage.assertArticleTextIsVisible(newArticle.text);
  });
  await test.step(`Check the new tag is shown`, async () => {
    await viewArticlePage.assertArticleTagIsVisible(newArticle.tags[0]);
  });
  await test.step(`Check the old tag is not shown`, async () => {
    await viewArticlePage.assertArticleTagIsNotVisible(
      articleWithOneTag.tags[0],
    );
  });
});

test('Remove the title from an article', async ({
  homePage,
  createArticlePage,
  viewArticlePage,
  editArticlePage,
  articleWithoutTags,
}) => {
  await test.step(`Create the article`, async () => {
    await createNewArticle(
      homePage,
      createArticlePage,
      viewArticlePage,
      articleWithoutTags,
    );
  });

  articleWithoutTags.title = '';
  await test.step(`Update the article`, async () => {
    await editArticle(viewArticlePage, editArticlePage, articleWithoutTags);
  });

  await test.step(`Check the error message`, async () => {
    await editArticlePage.assertErrorMessageContainsText(TITLE_CANNOT_BE_EMPTY);
  });
});

test('Remove the description from an article', async ({
  homePage,
  createArticlePage,
  viewArticlePage,
  editArticlePage,
  articleWithoutTags,
}) => {
  await test.step(`Create the article`, async () => {
    await createNewArticle(
      homePage,
      createArticlePage,
      viewArticlePage,
      articleWithoutTags,
    );
  });

  articleWithoutTags.description = '';
  await test.step(`Update the article`, async () => {
    await editArticle(viewArticlePage, editArticlePage, articleWithoutTags);
  });

  await test.step(`Check the error message`, async () => {
    await editArticlePage.assertErrorMessageContainsText(
      DESCRIPTION_CANNOT_BE_EMPTY,
    );
  });
});

test('Remove the text from an article', async ({
  homePage,
  createArticlePage,
  viewArticlePage,
  editArticlePage,
  articleWithoutTags,
}) => {
  await test.step(`Create the article`, async () => {
    await createNewArticle(
      homePage,
      createArticlePage,
      viewArticlePage,
      articleWithoutTags,
    );
  });

  articleWithoutTags.text = '';
  await test.step(`Update the article`, async () => {
    await editArticle(viewArticlePage, editArticlePage, articleWithoutTags);
  });

  await test.step(`Check the error message`, async () => {
    await editArticlePage.assertErrorMessageContainsText(TEXT_CANNOT_BE_EMPTY);
  });
});

import { test as base } from '../_fixtures/fixturesGeneric';
import { CreateArticlePage } from '../../src/ui/pages/article/CreateArticlePage';
import { EditArticlePage } from '../../src/ui/pages/article/EditArticlePage';
import { ViewArticlePage } from '../../src/ui/pages/article/ViewArticlePage';
import { generateNewArticleData } from '../../src/common/testData/generateNewArticleData';

export const test = base.extend<{
    createArticlePage : CreateArticlePage;
    editArticlePage : EditArticlePage;
    viewArticlePage : ViewArticlePage;
    articleWithoutTags : ReturnType<typeof generateNewArticleData>;
    articleWithOneTag : ReturnType<typeof generateNewArticleData>;
    articleWithTwoTags : ReturnType<typeof generateNewArticleData>;
}> ({
    createArticlePage : async ({page}, use) => {
        const createArticlePage = new CreateArticlePage(page); 
        await use(createArticlePage);
    },
    editArticlePage : async ({page}, use) => {
        const editArticlePage = new EditArticlePage(page);
        await use(editArticlePage);
    },
    viewArticlePage : async ({page}, use) => {
        const viewArticlePage = new ViewArticlePage(page);
        await use(viewArticlePage);
    },
    articleWithoutTags : async ({logger}, use) => {
        console.log('LOGGER:', logger);
        console.log('DEBUG TYPE:', typeof logger?.debug);
        console.log('LOGGER CLASS:', logger?.constructor?.name);
        const articleWithoutTags = generateNewArticleData(logger);
        await use(articleWithoutTags);
    },
    articleWithOneTag : async ({logger}, use) => {
        const articleWithOneTag = generateNewArticleData(logger, 1);
        await use(articleWithOneTag);
    },
    articleWithTwoTags : async ({logger}, use) => {
        const articleWithTwoTags = generateNewArticleData(logger, 2);
        await use(articleWithTwoTags);
    }
})
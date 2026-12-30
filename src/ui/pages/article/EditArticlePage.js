import { test, expect } from '@playwright/test';

export class EditArticlePage {
  constructor(page) {
    this.page = page;
    this.articleTitleHeader = page.getByRole('heading');
    this.titleField = page.getByPlaceholder('Article Title');
    this.descriptionField = page.getByPlaceholder(`What's this article about?`);
    this.textField = page.getByPlaceholder('Write your article (in markdown)');
    this.tagsField = page.getByPlaceholder('Enter tags');
    this.deleteTagButton = page.locator('.tag-pill i');
    this.updateArticleButton = page.getByRole('button', { name: 'Update' });
    this.errorMessage = page.getByRole('list').nth(1);
  }

  async editTitleField(oldTitle, newTitle) {
    await test.step('Edit article title', async () => {
      await expect(this.titleField).toHaveValue(oldTitle);
      await this.titleField.fill(newTitle);
    });
  }

  async editDescriptionField(oldDescription, newDescription) {
    await test.step('Edit article description', async () => {
      await expect(this.descriptionField).toHaveValue(oldDescription);
      await this.descriptionField.fill(newDescription);
    });
  }

  async editTextField(oldText, newText) {
    await test.step('Edit article text', async () => {
      await expect(this.textField).toHaveValue(oldText);
      await this.textField.fill(newText);
    });
  }

  async fillTagsField(tags) {
    await test.step(`Fill the 'Tags' field`, async () => {
      for (const tag of tags) {
        await this.tagsField.fill(tag);
        await this.page.keyboard.press('Enter');
      }
    });
  }

  async removeArticleTag() {
    await test.step('Remove an article tag', async () => {
      await this.deleteTagButton.click();
    });
  }

  async clickUpdateArticleButton() {
    await test.step(`Click the 'Update Article' button`, async () => {
      await this.updateArticleButton.click();
    });
  }

  async assertClearedTitleField(error) {
    await test.step('Clear article title and assert error', async () => {
      await this.titleField.clear();
      await this.updateArticleButton.click();
      await expect(this.errorMessage).toContainText(error);
    });
  }

  async assertClearedDescriptionField(error) {
    await test.step('Clear article description and assert error', async () => {
      await this.descriptionField.clear();
      await this.updateArticleButton.click();
      await expect(this.errorMessage).toContainText(error);
    });
  }

  async assertClearedTextField(error) {
    await test.step('Clear article text and assert error', async () => {
      await this.textField.clear();
      await this.updateArticleButton.click();
      await expect(this.errorMessage).toContainText(error);
    });
  }

  async assertDescriptionFieldValue(description) {
    await test.step(`Assert the 'Description' field value`, async () => {
      await expect(this.descriptionField).toHaveValue(description);
    });
  }

  async assertArticleTitle(title) {
    await test.step(`Assert the article has correct title'`, async () => {
      await expect(this.articleTitleHeader).toContainText(title);
    });
  }

  async assertArticleText(text) {
    await test.step(`Assert the article has correct text'`, async () => {
      await expect(this.page.getByText(text)).toBeVisible();
    });
  }
}

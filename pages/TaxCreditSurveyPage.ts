import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class TaxCreditSurvey extends BasePage {

  private get basicInformation() {
    return {
      firstNameTextbox: this.page.locator('[data-question-id-text="VoterFirstName"]').getByRole('textbox'),
      lastNameTextbox: this.page.locator('[data-question-id-text="VoterLastName"]').getByRole('textbox'),
      emailAddressTextbox: this.page.locator('[data-question-id-text="VoterEmail"]').getByRole('textbox'),
      streetAddressTextbox: this.page.locator('[data-question-id-text="VoterAddressLine1"]').getByRole('textbox'),
      cityTextbox: this.page.locator('[data-question-id-text="VoterCity"]').getByRole('textbox'),
      zipCodeTextbox: this.page.locator('[data-question-id-text="VoterPostalCode"]').getByRole('textbox'),
    }
  }

  private get yesNoQuestions() {
    return {
      receivedSnapQuestion: this.page.locator('[data-question-id-text="SnapCombinedRecent"]'),
      receivedTanfQuestion: this.page.locator('[data-question-id-text="TanfCombinedRecent"]'),
      veteranQuestion: this.page.locator('[data-question-id-text="USArmedForces"]'),
      disabilityQuestion: this.page.locator('[data-question-id-text="DisabledPerson"]'),
      convictedQuestion: this.page.locator('[data-question-id-text="Convicted"]'),
      unemployedQuestion: this.page.locator('[data-question-id-text="LongTermUnemployed"]')
    }
  }

  private get additionalInformation() {
    return {
      title: this.page.getByText('Additional Information'),
      nameTextbox: this.page.locator('//input[@type="text"]'),
      submitFormButton: this.page.locator('//input[@type="submit"]')
    }
  }

  private nextButton = this.page.locator('input[value="Next"]');

  async goToTaxCreditSurveyPage() {
    await this.navigateToURL('https://uat-survey.taxcreditco.com/automation-challenge');
  }

  async fillBasicInformation(firstName: string, lastName: string, email: string, address: string, city: string, zipCode: string): Promise<void> {
    await this.waitForVisible(this.basicInformation.firstNameTextbox);
    await this.basicInformation.firstNameTextbox.fill(firstName);
    await this.basicInformation.lastNameTextbox.fill(lastName);
    await this.basicInformation.emailAddressTextbox.fill(email);
    await this.basicInformation.streetAddressTextbox.fill(address);
    await this.basicInformation.cityTextbox.fill(city);
    await this.basicInformation.zipCodeTextbox.fill(zipCode);
    await this.nextButton.click();
  }

  async answerYesNoQuestions(answers: { [key: string]: 'Yes' | 'No' }): Promise<void> {
    await this.waitForVisible(this.yesNoQuestions.receivedSnapQuestion);

    for (const [questionKey, answer] of Object.entries(answers)) {
      const questionLocator = this.yesNoQuestions[questionKey as keyof typeof this.yesNoQuestions];
      if (questionLocator) {
        await questionLocator.getByText(answer).click();
      } else {
        console.warn(`No locator found for question key: ${questionKey}`);
      }
    }
    await this.nextButton.click();
  }

  async confirmFirstAndLastName(name: string): Promise<boolean> {
    await this.waitForVisible(this.additionalInformation.title);
    return await this.additionalInformation.nameTextbox.inputValue() === name;
  }

  async submitForm(): Promise<void> {
    await this.clickElement(this.additionalInformation.submitFormButton);
  }
}
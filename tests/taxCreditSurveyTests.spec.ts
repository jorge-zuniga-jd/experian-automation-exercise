import { test, expect } from '@playwright/test';
import { TaxCreditSurvey } from '../pages/TaxCreditSurveyPage';

test.describe('Tax Credit Survey Page', () => {
  test('Completing the Credit Survey redirects to Employer Services page', async ({ page }) => {
    const taxCreditSurvey = new TaxCreditSurvey(page);
    const firstName = 'Jorge';
    const lastName = 'Zuniga';

    await taxCreditSurvey.goToTaxCreditSurveyPage();
    await taxCreditSurvey.fillBasicInformation(
      firstName,
      lastName,
      'jorge.zuniga@example.com',
      'test address 123',
      'Heredia',
      '12345'
    );

    await taxCreditSurvey.answerYesNoQuestions({
      receivedSnapQuestion: 'No',
      receivedTanfQuestion: 'No',
      veteranQuestion: 'No',
      disabilityQuestion: 'No',
      convictedQuestion: 'No',
      unemployedQuestion: 'No'
    });
    
    expect(await taxCreditSurvey.confirmFirstAndLastName(`${firstName} ${lastName}`)).toBe(true);

    await taxCreditSurvey.submitForm();

    const isOnEmployerServicesPage = await taxCreditSurvey.validateCurrentURL('https://www.experian.com/employer-services');
    expect(isOnEmployerServicesPage).toBe(true);
  });
});

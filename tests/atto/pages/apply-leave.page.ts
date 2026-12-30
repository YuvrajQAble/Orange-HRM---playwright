import { Locator, Page } from '@playwright/test';
import { BasePage } from './base.page';

export class ApplyLeavePage extends BasePage {
  readonly path = '/web/index.php/leave/applyLeave';

  // The dropdown trigger shows '-- Select --' before a value is chosen;
  // the verified role locator is used here per locator-priority rules.
  readonly leaveTypeDropdown: Locator = this.page.getByRole('option', { name: '-- Select --' });
  readonly leaveBalanceLabel: Locator = this.page.getByText('Leave Balance', { exact: true });
  readonly durationFullDay: Locator = this.page.getByText('Full Day', { exact: true });

  // Both date inputs share the same placeholder; nth(0) = From Date, nth(1) = To Date
  private readonly fromDateInput: Locator = this.page.getByPlaceholder('yyyy-dd-mm').nth(0);
  private readonly toDateInput: Locator = this.page.getByPlaceholder('yyyy-dd-mm').nth(1);

  private readonly commentTextarea: Locator = this.page.locator(
    'div.oxd-grid-2.orangehrm-full-width-grid > div.oxd-grid-item.oxd-grid-item--gutters > div.oxd-input-group.oxd-input-field-bottom-space > div:nth-of-type(2) > textarea.oxd-textarea.oxd-textarea--active'
  );
  private readonly applyButton: Locator = this.page.getByRole('button', { name: 'Apply' });

  async open(): Promise<void> {
    await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/leave/applyLeave');
    await this.page.waitForLoadState('networkidle');
  }

  /** Restores the soft-deleted Annual Leave type (ID 11) by navigating to its edit URL and saving. */
  async restoreAnnualLeaveType(): Promise<void> {
    await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/leave/defineLeaveType/11');
    await this.page.waitForLoadState('networkidle');
    const nameInput = this.page.locator(
      'form.oxd-form > div.oxd-form-row:nth-of-type(1) > div.oxd-input-group.oxd-input-field-bottom-space > div:nth-of-type(2) > input.oxd-input'
    );
    if (await nameInput.count() > 0) {
      await nameInput.fill('Annual Leave');
      await this.page.getByRole('button', { name: 'Save' }).click();
      await this.page.waitForLoadState('networkidle');
    }
  }

  async selectLeaveType(leaveTypeName: string): Promise<void> {
    // Click the wrapper text to open the dropdown, then pick the option
    await this.page.locator(
      'div.oxd-input-group.oxd-input-field-bottom-space > div:nth-of-type(2) > div.oxd-select-wrapper > div.oxd-select-text.oxd-select-text--active > div.oxd-select-text-input:nth-of-type(1)'
    ).click();
    await this.page.getByRole('option', { name: leaveTypeName }).click();
  }

  async setFromDate(dateYYYYDDMM: string): Promise<void> {
    await this.fromDateInput.fill(dateYYYYDDMM);
    await this.fromDateInput.press('Tab');
  }

  async setToDate(dateYYYYDDMM: string): Promise<void> {
    await this.toDateInput.fill(dateYYYYDDMM);
    await this.toDateInput.press('Tab');
  }

  async enterComment(text: string): Promise<void> {
    await this.commentTextarea.fill(text);
  }

  async apply(): Promise<void> {
    await this.applyButton.click();
    await this.page.waitForURL((url) => /viewMyLeaveList/i.test(url.pathname + url.search));
  }
}

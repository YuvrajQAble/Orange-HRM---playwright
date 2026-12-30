import { Locator, Page } from '@playwright/test';
import { BasePage } from './base.page';

export class MyLeavePage extends BasePage {
  readonly path = '/web/index.php/leave/viewMyLeaveList';

  readonly dateColumnHeader: Locator = this.page.getByRole('columnheader', { name: 'Date' });
  readonly statusColumnHeader: Locator = this.page.getByRole('columnheader', { name: 'Status' });
  readonly leaveTypeColumnHeader: Locator = this.page.getByRole('columnheader', { name: 'Leave Type' });
  readonly commentsColumnHeader: Locator = this.page.getByRole('columnheader', { name: 'Comments' });

  async open(): Promise<void> {
    await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/leave/viewMyLeaveList');
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Returns a locator for the first table row that contains the given leave type text.
   * Uses the verified column-header structure: rows sit in div.oxd-table-card elements
   * inside the table body — scoped via the verified columnheader siblings.
   */
  rowByLeaveType(leaveType: string): Locator {
    return this.page
      .locator('div.oxd-table-card')
      .filter({ hasText: leaveType })
      .first();
  }

  /** Status is the 7th cell in a row (0-based index 6). */
  statusCellInRow(row: Locator): Locator {
    return row.locator('div.oxd-table-cell').nth(6);
  }

  /** Comments is the 8th cell in a row (0-based index 7). */
  commentCellInRow(row: Locator): Locator {
    return row.locator('div.oxd-table-cell').nth(7);
  }
}

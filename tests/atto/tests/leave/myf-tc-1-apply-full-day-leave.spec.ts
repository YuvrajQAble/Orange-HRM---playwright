import { test, expect } from "../../fixtures/test.fixture";
import { getCredential } from "../../utils/tesbo-vault";
import { LoginPage } from "../../pages/login.page";
import { ApplyLeavePage } from "../../pages/apply-leave.page";
import { MyLeavePage } from "../../pages/my-leave.page";

/** Returns next Monday's date string in OrangeHRM's yyyy-dd-mm format (year-day-month). */
function nextMondayYYYYDDMM(): string {
  const today = new Date();
  const day = today.getDay();
  const daysUntilMonday = day === 1 ? 7 : (8 - day) % 7;
  const monday = new Date(today);
  monday.setDate(today.getDate() + daysUntilMonday);
  const yyyy = monday.getFullYear();
  const dd = String(monday.getDate()).padStart(2, '0');
  const mm = String(monday.getMonth() + 1).padStart(2, '0');
  return `${yyyy}-${dd}-${mm}`;
}

test(
  'MYF-TC-1: Apply for full-day leave with Leave Type, From Date, To Date, and Comment populated — request appears in My Leave as Pending',
  async ({ page }) => {
    const cred = await getCredential('Login from chat (Admin)');
    const loginPage = new LoginPage(page);
    const applyLeavePage = new ApplyLeavePage(page);
    const myLeavePage = new MyLeavePage(page);
    const leaveDate = nextMondayYYYYDDMM();
    const comment = 'TSB-run-fabaf71f personal errand';
    const currentYear = new Date().getFullYear();

    // ── ARRANGE ─────────────────────────────────────────────────────────────
    await loginPage.open();
    await loginPage.signIn(cred.username, cred.password);

    // Restore Annual Leave type (ID 11) via its edit page
    await applyLeavePage.restoreAnnualLeaveType();

    // Add entitlement for Annual Leave (leaveTypeId=11, empNumber=7) for current and next year
    for (const year of [currentYear, currentYear + 1]) {
      await page.request.post(
        'https://opensource-demo.orangehrmlive.com/web/index.php/api/v2/leave/leave-entitlements',
        {
          data: {
            empNumber: 7,
            leaveTypeId: 11,
            entitlement: 10,
            fromDate: `${year}-01-01`,
            toDate: `${year}-12-31`,
          },
        }
      );
    }

    // ── ACT ──────────────────────────────────────────────────────────────────
    await applyLeavePage.open();

    await expect(applyLeavePage.leaveTypeDropdown).toBeVisible();

    await applyLeavePage.selectLeaveType('Annual Leave');

    await expect(applyLeavePage.leaveBalanceLabel).toBeVisible();

    await applyLeavePage.setFromDate(leaveDate);
    await applyLeavePage.setToDate(leaveDate);

    await expect(applyLeavePage.durationFullDay).toBeVisible();

    await applyLeavePage.enterComment(comment);
    await applyLeavePage.apply();

    // ── ASSERT ───────────────────────────────────────────────────────────────
    await expect(page).toHaveURL(/leave\/viewMyLeaveList/);

    await expect(myLeavePage.dateColumnHeader).toBeVisible();
    await expect(myLeavePage.statusColumnHeader).toBeVisible();

    const leaveRow = myLeavePage.rowByLeaveType('Annual Leave');
    await expect(leaveRow).toBeVisible();

    await expect(myLeavePage.statusCellInRow(leaveRow)).toContainText('Pending Approval');
    await expect(myLeavePage.commentCellInRow(leaveRow)).toContainText('TSB-run-fabaf71f personal errand');
  }
);

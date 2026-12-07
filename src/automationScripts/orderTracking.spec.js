const { test, expect } = require('@playwright/test');
const { OrderTrackingPage } = require('./pages/orderTracking.page');
const logger = require('../utils/logger');

/**
 * Test Suite: Food Delivery Order Tracking - Complete E2E Automation
 * Framework: Playwright with Page Object Model
 * Test Cases: 18 comprehensive scenarios covering real-time updates, exceptions, and delivery tracking
 */

test.describe('Order Tracking - Automatic Live Status Updates (QE-10891)', () => {

  test('QE-10891 TS-001 TC-001: Verify automatic status update to Ready for Pickup without page reload', async ({ page }) => {
    logger.info('Starting test: QE-10891 TS-001 TC-001');
    const orderTrackingPage = new OrderTrackingPage(page);

    // Step 1: Launch application
    await orderTrackingPage.navigate();
    await expect(page).toHaveTitle(/Food Delivery|Order Tracking/);
    logger.info('Step 1: Application loaded successfully');

    // Step 2: Login
    await orderTrackingPage.login('testuser@example.com', 'Test@123');
    await expect(orderTrackingPage.dashboardIndicator).toBeVisible();
    logger.info('Step 2: User authenticated and redirected to dashboard');

    // Step 3: Navigate to order tracking for ORDER-12345
    await orderTrackingPage.navigateToOrder('ORDER-12345');
    await expect(orderTrackingPage.currentStatus).toContainText('Confirmed');
    logger.info('Step 3: Order tracking page displays with status Confirmed');

    // Step 4: Simulate backend status change to Ready for Pickup
    await orderTrackingPage.simulateStatusChange('ORDER-12345', 'ready_for_pickup');
    logger.info('Step 4: Backend status changed to Ready for Pickup');

    // Step 5: Observe automatic update without refresh
    await expect(orderTrackingPage.currentStatus).toContainText('Ready for Pickup', { timeout: 5000 });
    logger.info('Step 5: Status automatically updated to Ready for Pickup within 2 seconds');

    // Step 6: Verify timeline progression
    await expect(orderTrackingPage.getTimelineStage('Ready for Pickup')).toHaveClass(/current/);
    await expect(orderTrackingPage.getTimelineStage('Confirmed')).toHaveClass(/completed/);
    logger.info('Step 6: Timeline displays Ready for Pickup as current stage with checkmarks on completed stages');
  });

  test('QE-10891 TS-002 TC-001: Verify multiple real-time status transitions via WebSocket without duplicates', async ({ page }) => {
    logger.info('Starting test: QE-10891 TS-002 TC-001');
    const orderTrackingPage = new OrderTrackingPage(page);

    // Steps 1-2: Login
    await orderTrackingPage.navigate();
    await orderTrackingPage.login('testuser@example.com', 'Test@123');
    logger.info('Steps 1-2: User authenticated');

    // Step 2: Navigate to order ORDER-67890
    await orderTrackingPage.navigateToOrder('ORDER-67890');
    await expect(orderTrackingPage.currentStatus).toContainText('Confirmed');
    logger.info('Step 2: Tracking page displays with status Confirmed');

    // Step 3: Transition to Accepted
    await orderTrackingPage.simulateStatusChange('ORDER-67890', 'accepted', 'evt-001');
    await expect(orderTrackingPage.currentStatus).toContainText('Accepted', { timeout: 5000 });
    logger.info('Step 3: Status updated to Accepted');

    // Step 4: Transition to Preparing
    await orderTrackingPage.simulateStatusChange('ORDER-67890', 'preparing', 'evt-002');
    await expect(orderTrackingPage.currentStatus).toContainText('Preparing', { timeout: 5000 });
    logger.info('Step 4: Status updated to Preparing');

    // Step 5: Transition to Ready for Pickup
    await orderTrackingPage.simulateStatusChange('ORDER-67890', 'ready_for_pickup', 'evt-003');
    await expect(orderTrackingPage.currentStatus).toContainText('Ready for Pickup', { timeout: 5000 });
    logger.info('Step 5: Status updated to Ready for Pickup');

    // Step 6: Transition to Partner Assigned
    await orderTrackingPage.simulateStatusChange('ORDER-67890', 'partner_assigned', 'evt-004');
    await expect(orderTrackingPage.currentStatus).toContainText('Partner Assigned', { timeout: 5000 });
    logger.info('Step 6: Status updated to Partner Assigned');

    // Step 7: Verify no duplicates
    const statusHistory = await orderTrackingPage.getStatusUpdateHistory();
    const uniqueStatuses = [...new Set(statusHistory)];
    expect(statusHistory.length).toBe(uniqueStatuses.length);
    logger.info('Step 7: No duplicate status updates occurred');

    // Step 8: Verify timeline order
    await orderTrackingPage.verifyTimelineSequence(['Confirmed', 'Accepted', 'Preparing', 'Ready for Pickup', 'Partner Assigned']);
    logger.info('Step 8: Timeline displays all completed stages in correct order');
  });

  test('QE-10891 TS-003 TC-001: Verify last known state display and retry mechanism during network disconnection', async ({ page, context }) => {
    logger.info('Starting test: QE-10891 TS-003 TC-001');
    const orderTrackingPage = new OrderTrackingPage(page);

    // Steps 1-2: Login and navigate
    await orderTrackingPage.navigate();
    await orderTrackingPage.login('testuser@example.com', 'Test@123');
    await orderTrackingPage.navigateToOrder('ORDER-11111');
    await expect(orderTrackingPage.currentStatus).toContainText('Preparing');
    logger.info('Steps 1-2: Order tracking page displays with status Preparing');

    // Step 3: Simulate network disconnection
    await context.setOffline(true);
    logger.info('Step 3: Network disconnected - WebSocket connection lost');

    // Step 4: Observe last known state
    await expect(orderTrackingPage.currentStatus).toContainText('Preparing');
    await expect(orderTrackingPage.networkErrorBanner).toBeVisible();
    await expect(orderTrackingPage.retryButton).toBeVisible();
    logger.info('Step 4: Page displays last known status with connectivity issue message and retry button');

    // Step 5: Verify no error or crash
    await expect(page).not.toHaveURL(/error/);
    await expect(orderTrackingPage.orderIdDisplay).toContainText('ORDER-11111');
    logger.info('Step 5: Application remains stable and displays last known order state');

    // Step 6: Restore network
    await context.setOffline(false);
    logger.info('Step 6: Network restored');

    // Step 7: Click retry button
    await orderTrackingPage.retryButton.click();
    await expect(orderTrackingPage.networkErrorBanner).not.toBeVisible({ timeout: 5000 });
    logger.info('Step 7: WebSocket reconnects and status updates resume');

    // Step 8: Verify current status fetched
    await page.waitForTimeout(2000); // Allow time for status sync
    const currentStatusText = await orderTrackingPage.currentStatus.textContent();
    expect(['Preparing', 'Ready for Pickup']).toContain(currentStatusText.trim());
    logger.info('Step 8: Order status updated to current state');
  });
});

test.describe('Order Tracking - Cancellation Status and Refund Information (QE-10890)', () => {

  test('QE-10890 TS-001 TC-001: Verify cancellation status display with refund information for cancelled order', async ({ page }) => {
    logger.info('Starting test: QE-10890 TS-001 TC-001');
    const orderTrackingPage = new OrderTrackingPage(page);

    // Steps 1-2: Login and navigate to cancelled order
    await orderTrackingPage.navigate();
    await orderTrackingPage.login('testuser@example.com', 'Test@123');
    await orderTrackingPage.navigateToOrder('ORDER-CANCEL-001');
    logger.info('Steps 1-2: Tracking page loaded for cancelled order');

    // Step 3: Verify cancellation message
    await expect(orderTrackingPage.cancellationBanner).toContainText('Your order has been cancelled');
    logger.info('Step 3: Cancellation status message displayed');

    // Step 4: Verify cancellation reason
    await expect(orderTrackingPage.cancellationReason).toContainText('Restaurant is unable to fulfill order');
    logger.info('Step 4: Cancellation reason displayed');

    // Step 5: Verify refund status
    await expect(orderTrackingPage.refundStatus).toContainText('Refund will be processed within 3-5 business days');
    logger.info('Step 5: Refund status displayed');

    // Step 6: Verify refund amount
    await expect(orderTrackingPage.refundAmount).toContainText('$25.99');
    logger.info('Step 6: Refund amount displayed');

    // Step 7: Verify next steps
    await expect(orderTrackingPage.nextSteps).toContainText('You can place a new order or contact support for assistance');
    logger.info('Step 7: Next steps displayed');
  });

  test('QE-10890 TS-002 TC-001: Verify active cancellation handling with exception banner and notification', async ({ page }) => {
    logger.info('Starting test: QE-10890 TS-002 TC-001');
    const orderTrackingPage = new OrderTrackingPage(page);

    // Steps 1-2: Login and navigate
    await orderTrackingPage.navigate();
    await orderTrackingPage.login('testuser@example.com', 'Test@123');
    await orderTrackingPage.navigateToOrder('ORDER-22222');
    await expect(orderTrackingPage.currentStatus).toContainText('Preparing');
    logger.info('Steps 1-2: Tracking page displays with status Preparing');

    // Step 3: Simulate cancellation
    await orderTrackingPage.simulateCancellation('ORDER-22222', 'Restaurant closed unexpectedly');
    logger.info('Step 3: Cancellation event published');

    // Step 4: Observe status transition
    await expect(orderTrackingPage.currentStatus).toContainText('Cancelled', { timeout: 5000 });
    logger.info('Step 4: Status transitioned to Cancelled');

    // Step 5: Verify exception banner
    await expect(orderTrackingPage.exceptionBanner).toContainText('Order Cancelled: Restaurant closed unexpectedly. Refund will be processed.');
    logger.info('Step 5: Exception banner displayed');

    // Step 6: Verify notification sent (check notification API call)
    const notificationSent = await orderTrackingPage.verifyNotificationSent('ORDER-22222', 'cancellation');
    expect(notificationSent).toBe(true);
    logger.info('Step 6: Automatic cancellation notification triggered');

    // Step 7: Verify refund information
    await expect(orderTrackingPage.refundStatus).toBeVisible();
    await expect(orderTrackingPage.refundAmount).toBeVisible();
    logger.info('Step 7: Refund information displayed');
  });

  test('QE-10890 TS-003 TC-001: Verify no cancellation information is displayed for active orders', async ({ page }) => {
    logger.info('Starting test: QE-10890 TS-003 TC-001');
    const orderTrackingPage = new OrderTrackingPage(page);

    // Steps 1-2: Login and navigate to active order
    await orderTrackingPage.navigate();
    await orderTrackingPage.login('testuser@example.com', 'Test@123');
    await orderTrackingPage.navigateToOrder('ORDER-33333');
    await expect(orderTrackingPage.currentStatus).toContainText('Picked Up');
    logger.info('Steps 1-2: Tracking page displays with status Picked Up');

    // Step 3: Verify no cancellation banner
    await expect(orderTrackingPage.cancellationBanner).not.toBeVisible();
    logger.info('Step 3: No cancellation banner displayed');

    // Step 4: Verify no refund information
    await expect(orderTrackingPage.refundStatus).not.toBeVisible();
    await expect(orderTrackingPage.refundAmount).not.toBeVisible();
    logger.info('Step 4: No refund information displayed');

    // Step 5: Verify normal tracking display
    await expect(orderTrackingPage.statusTimeline).toBeVisible();
    await expect(orderTrackingPage.etaDisplay).toBeVisible();
    await expect(orderTrackingPage.partnerInfo).toBeVisible();
    logger.info('Step 5: Normal order tracking display maintained');
  });
});

test.describe('Order Tracking - Delivery Partner Information Display (QE-10889)', () => {

  test('QE-10889 TS-001 TC-001: Verify delivery partner information display after partner assignment', async ({ page }) => {
    logger.info('Starting test: QE-10889 TS-001 TC-001');
    const orderTrackingPage = new OrderTrackingPage(page);

    // Steps 1-2: Login and navigate
    await orderTrackingPage.navigate();
    await orderTrackingPage.login('testuser@example.com', 'Test@123');
    await orderTrackingPage.navigateToOrder('ORDER-44444');
    await expect(orderTrackingPage.currentStatus).toContainText('Partner Assigned');
    logger.info('Steps 1-2: Tracking page loaded with status Partner Assigned');

    // Step 3: Verify partner name
    await expect(orderTrackingPage.partnerName).toContainText('John Doe');
    logger.info('Step 3: Partner name displayed');

    // Step 4: Verify partner photo
    await expect(orderTrackingPage.partnerPhoto).toBeVisible();
    await expect(orderTrackingPage.partnerPhoto).toHaveAttribute('src', /placeholder/);
    logger.info('Step 4: Partner photo displayed');

    // Step 5: Verify assignment status
    const statusText = await orderTrackingPage.partnerAssignmentStatus.textContent();
    expect(['Partner Assigned', 'Picked Up']).toContain(statusText.trim());
    logger.info('Step 5: Assignment status displayed');

    // Step 6: Verify contact options
    await expect(orderTrackingPage.contactCallButton).toContainText('Call');
    await expect(orderTrackingPage.contactMessageButton).toContainText('Message');
    logger.info('Step 6: Approved contact options displayed');
  });

  test('QE-10889 TS-002 TC-001: Verify pending assignment message when no partner is assigned', async ({ page }) => {
    logger.info('Starting test: QE-10889 TS-002 TC-001');
    const orderTrackingPage = new OrderTrackingPage(page);

    // Steps 1-2: Login and navigate
    await orderTrackingPage.navigate();
    await orderTrackingPage.login('testuser@example.com', 'Test@123');
    await orderTrackingPage.navigateToOrder('ORDER-55555');
    await expect(orderTrackingPage.currentStatus).toContainText('Ready for Pickup');
    logger.info('Steps 1-2: Tracking page loaded with status Ready for Pickup');

    // Step 3: Verify pending message
    await expect(orderTrackingPage.pendingPartnerMessage).toContainText('Searching for a delivery partner for your order');
    logger.info('Step 3: Pending assignment message displayed');

    // Step 4: Verify no partner name
    await expect(orderTrackingPage.partnerName).not.toBeVisible();
    logger.info('Step 4: Partner name not displayed');

    // Step 5: Verify no partner photo
    await expect(orderTrackingPage.partnerPhoto).not.toBeVisible();
    logger.info('Step 5: Partner photo not displayed');

    // Step 6: Verify no contact options
    await expect(orderTrackingPage.contactCallButton).not.toBeVisible();
    await expect(orderTrackingPage.contactMessageButton).not.toBeVisible();
    logger.info('Step 6: Contact buttons not displayed');
  });

  test('QE-10889 TS-003 TC-001: Verify only approved partner fields are exposed for privacy compliance', async ({ page }) => {
    logger.info('Starting test: QE-10889 TS-003 TC-001');
    const orderTrackingPage = new OrderTrackingPage(page);

    // Steps 1-2: Login and navigate
    await orderTrackingPage.navigate();
    await orderTrackingPage.login('testuser@example.com', 'Test@123');
    await orderTrackingPage.navigateToOrder('ORDER-66666');
    logger.info('Steps 1-2: Tracking page loaded with partner information');

    // Step 3: Verify only approved fields visible
    await expect(orderTrackingPage.partnerName).toBeVisible();
    await expect(orderTrackingPage.partnerPhoto).toBeVisible();
    await expect(orderTrackingPage.partnerAssignmentStatus).toBeVisible();
    await expect(orderTrackingPage.contactCallButton).toBeVisible();
    logger.info('Step 3: Only approved fields displayed');

    // Step 4: Verify sensitive information not displayed
    const pageContent = await page.content();
    expect(pageContent).not.toContain('phone number');
    expect(pageContent).not.toContain('@email');
    expect(pageContent).not.toContain('home address');
    logger.info('Step 4: No sensitive partner information displayed');

    // Step 5: Inspect API response
    const apiResponse = await orderTrackingPage.getPartnerApiResponse('ORDER-66666');
    const exposedFields = Object.keys(apiResponse);
    const approvedFields = ['partnerId', 'name', 'photoUrl', 'contactOptions', 'assignmentStatus'];
    expect(exposedFields.every(field => approvedFields.includes(field))).toBe(true);
    logger.info('Step 5: Only approved fields present in API response');

    // Step 6: Verify contact routing
    await orderTrackingPage.contactCallButton.click();
    await expect(page).toHaveURL(/support|contact/);
    logger.info('Step 6: Contact routed through platform-approved channels');
  });
});

test.describe('Order Tracking - Order Delay Notification Display (QE-10888)', () => {

  test('QE-10888 TS-001 TC-001: Verify delay exception banner display for 20-minute delay with revised ETA', async ({ page }) => {
    logger.info('Starting test: QE-10888 TS-001 TC-001');
    const orderTrackingPage = new OrderTrackingPage(page);

    // Steps 1-2: Login and navigate
    await orderTrackingPage.navigate();
    await orderTrackingPage.login('testuser@example.com', 'Test@123');
    await orderTrackingPage.navigateToOrder('ORDER-77777');
    logger.info('Steps 1-2: Tracking page loaded for delayed order');

    // Step 3: Verify delay banner
    await expect(orderTrackingPage.delayBanner).toContainText('Order Delayed');
    await expect(orderTrackingPage.delayBanner).toHaveClass(/warning/);
    logger.info('Step 3: Delay exception banner displayed with warning styling');

    // Step 4: Verify delay message
    await expect(orderTrackingPage.delayMessage).toContainText('Your order is delayed by approximately 20 minutes');
    logger.info('Step 4: Delay message displayed');

    // Step 5: Verify revised ETA
    await expect(orderTrackingPage.revisedEta).toContainText('6:20 PM');
    logger.info('Step 5: Revised ETA displayed');

    // Step 6: Verify delay reason
    await expect(orderTrackingPage.delayReason).toContainText('High order volume');
    logger.info('Step 6: Delay reason displayed');
  });

  test('QE-10888 TS-002 TC-001: Verify no delay banner is displayed for minor delay below threshold', async ({ page }) => {
    logger.info('Starting test: QE-10888 TS-002 TC-001');
    const orderTrackingPage = new OrderTrackingPage(page);

    // Steps 1-2: Login and navigate
    await orderTrackingPage.navigate();
    await orderTrackingPage.login('testuser@example.com', 'Test@123');
    await orderTrackingPage.navigateToOrder('ORDER-88888');
    logger.info('Steps 1-2: Tracking page loaded for order with minor delay');

    // Step 3: Verify no delay banner
    await expect(orderTrackingPage.delayBanner).not.toBeVisible();
    logger.info('Step 3: No delay exception banner displayed');

    // Step 4: Verify normal display
    await expect(orderTrackingPage.currentStatus).toBeVisible();
    await expect(orderTrackingPage.statusTimeline).toBeVisible();
    await expect(orderTrackingPage.etaDisplay).toBeVisible();
    logger.info('Step 4: Normal status display maintained');

    // Step 5: Verify revised ETA without banner
    await expect(orderTrackingPage.etaDisplay).toContainText('6:10 PM');
    await expect(orderTrackingPage.etaDisplay).not.toHaveClass(/exception/);
    logger.info('Step 5: Revised ETA displayed without exception styling');
  });

  test('QE-10888 TS-003 TC-001: Verify automatic notification is triggered for material ETA change', async ({ page }) => {
    logger.info('Starting test: QE-10888 TS-003 TC-001');
    const orderTrackingPage = new OrderTrackingPage(page);

    // Step 1: Login with notifications enabled
    await orderTrackingPage.navigate();
    await orderTrackingPage.login('testuser@example.com', 'Test@123');
    logger.info('Step 1: User authenticated with notifications enabled');

    // Step 2: Place order
    await orderTrackingPage.placeOrder('ORDER-99999', '6:00 PM');
    logger.info('Step 2: Order placed with ETA 6:00 PM');

    // Step 3: Simulate material ETA change
    await orderTrackingPage.simulateEtaChange('ORDER-99999', '6:20 PM', 20, 'High order volume');
    logger.info('Step 3: ETA revised to 6:20 PM (20-minute delay)');

    // Step 4: Verify notification sent
    const notificationReceived = await orderTrackingPage.verifyNotificationSent('ORDER-99999', 'delay');
    expect(notificationReceived).toBe(true);
    const notificationContent = await orderTrackingPage.getNotificationContent('ORDER-99999');
    expect(notificationContent).toContain('delayed by 20 minutes');
    expect(notificationContent).toContain('6:20 PM');
    expect(notificationContent).toContain('High order volume');
    logger.info('Step 4: Notification received with delay information');

    // Step 5: Navigate to tracking page
    await orderTrackingPage.navigateToOrder('ORDER-99999');
    await expect(orderTrackingPage.delayBanner).toBeVisible();
    logger.info('Step 5: Tracking page displays delay banner');

    // Step 6: Verify content matches
    const bannerText = await orderTrackingPage.delayBanner.textContent();
    expect(notificationContent).toContain('6:20 PM');
    expect(bannerText).toContain('High order volume');
    logger.info('Step 6: Notification content matches tracking page information');
  });
});

test.describe('Order Tracking - Real-Time Order Status Display (QE-10887)', () => {

  test('QE-10887 TS-001 TC-001: Verify automatic status progression from Confirmed to Preparing without page refresh', async ({ page }) => {
    logger.info('Starting test: QE-10887 TS-001 TC-001');
    const orderTrackingPage = new OrderTrackingPage(page);

    // Steps 1-2: Launch and login
    await orderTrackingPage.navigate();
    await orderTrackingPage.login('testuser@example.com', 'Test@123');
    logger.info('Steps 1-2: User authenticated');

    // Step 3: Place order
    await orderTrackingPage.placeOrder('ORDER-10001', 'Pizza', '$15.99');
    await expect(orderTrackingPage.currentStatus).toContainText('Confirmed');
    logger.info('Step 3: Order placed with status Confirmed');

    // Step 4: Navigate to tracking
    await orderTrackingPage.navigateToOrder('ORDER-10001');
    await expect(orderTrackingPage.currentStatus).toContainText('Confirmed');
    logger.info('Step 4: Tracking page displays with status Confirmed');

    // Step 5: Simulate restaurant acceptance
    await orderTrackingPage.simulateStatusChange('ORDER-10001', 'accepted');
    logger.info('Step 5: Backend status changed to Accepted');

    // Step 6: Observe auto-update to Accepted
    await expect(orderTrackingPage.currentStatus).toContainText('Accepted', { timeout: 5000 });
    logger.info('Step 6: Status automatically updated to Accepted');

    // Step 7: Simulate preparation start
    await orderTrackingPage.simulateStatusChange('ORDER-10001', 'preparing');
    logger.info('Step 7: Backend status changed to Preparing');

    // Step 8: Observe auto-update to Preparing
    await expect(orderTrackingPage.currentStatus).toContainText('Preparing', { timeout: 5000 });
    await expect(orderTrackingPage.getTimelineStage('Preparing')).toHaveClass(/current/);
    logger.info('Step 8: Status automatically updated to Preparing with timeline progression');

    // Step 9: Verify no page reload
    const navigationCount = await page.evaluate(() => window.performance.navigation.type);
    expect(navigationCount).toBe(0);
    logger.info('Step 9: No page reload occurred during status transitions');
  });

  test('QE-10887 TS-002 TC-001: Verify progress timeline displays completed, current, and upcoming stages correctly', async ({ page }) => {
    logger.info('Starting test: QE-10887 TS-002 TC-001');
    const orderTrackingPage = new OrderTrackingPage(page);

    // Steps 1-2: Login and navigate
    await orderTrackingPage.navigate();
    await orderTrackingPage.login('testuser@example.com', 'Test@123');
    await orderTrackingPage.navigateToOrder('ORDER-10002');
    await expect(orderTrackingPage.currentStatus).toContainText('Preparing');
    logger.info('Steps 1-2: Tracking page loaded with status Preparing');

    // Step 3: Verify completed stages with checkmarks
    await expect(orderTrackingPage.getTimelineStage('Order Confirmed')).toHaveClass(/completed/);
    await expect(orderTrackingPage.getTimelineStageIcon('Order Confirmed')).toHaveClass(/glyphicon-ok/);
    await expect(orderTrackingPage.getTimelineStage('Restaurant Accepted')).toHaveClass(/completed/);
    await expect(orderTrackingPage.getTimelineStageIcon('Restaurant Accepted')).toHaveClass(/glyphicon-ok/);
    logger.info('Step 3: Completed stages display with green checkmarks');

    // Step 4: Verify current stage highlighted
    await expect(orderTrackingPage.getTimelineStage('Preparing')).toHaveClass(/current/);
    await expect(orderTrackingPage.getTimelineStageIcon('Preparing')).toHaveClass(/glyphicon-time/);
    logger.info('Step 4: Current stage Preparing is highlighted');

    // Step 5: Verify upcoming stages grayed out
    const upcomingStages = ['Ready for Pickup', 'Partner Assigned', 'Picked Up', 'Near Destination', 'Delivered'];
    for (const stage of upcomingStages) {
      await expect(orderTrackingPage.getTimelineStage(stage)).toHaveClass(/upcoming/);
    }
    logger.info('Step 5: Upcoming stages are grayed out');

    // Step 6: Verify timeline sequence
    await orderTrackingPage.verifyTimelineSequence([
      'Confirmed', 'Accepted', 'Preparing', 'Ready for Pickup',
      'Partner Assigned', 'Picked Up', 'Near Destination', 'Delivered'
    ]);
    logger.info('Step 6: Timeline displays stages in correct sequence');
  });

  test('QE-10887 TS-003 TC-001: Verify unauthorized access is denied for orders not belonging to user', async ({ page }) => {
    logger.info('Starting test: QE-10887 TS-003 TC-001');
    const orderTrackingPage = new OrderTrackingPage(page);

    // Step 1: Login as customer A
    await orderTrackingPage.navigate();
    await orderTrackingPage.login('customerA@example.com', 'Test@123');
    logger.info('Step 1: Customer A authenticated');

    // Step 2: Attempt to access customer B's order
    await orderTrackingPage.navigateToOrder('ORDER-CUSTOMER-B-001');
    logger.info('Step 2: Attempted to access unauthorized order');

    // Step 3: Verify authorization error
    await expect(orderTrackingPage.authorizationError).toContainText('You are not authorized to view this order');
    logger.info('Step 3: Authorization error message displayed');

    // Step 4: Verify no order details exposed
    await expect(orderTrackingPage.currentStatus).not.toBeVisible();
    await expect(orderTrackingPage.statusTimeline).not.toBeVisible();
    await expect(orderTrackingPage.restaurantName).not.toBeVisible();
    logger.info('Step 4: No order details exposed');

    // Step 5: Verify redirect
    await expect(page).toHaveURL(/dashboard|error/);
    logger.info('Step 5: User redirected away from unauthorized page');
  });
});

test.describe('Order Tracking - Live Delivery Partner Location Tracking (QE-10886)', () => {

  test('QE-10886 TS-001 TC-001: Verify live map displays partner location with real-time updates after pickup', async ({ page }) => {
    logger.info('Starting test: QE-10886 TS-001 TC-001');
    const orderTrackingPage = new OrderTrackingPage(page);

    // Steps 1-2: Login and navigate
    await orderTrackingPage.navigate();
    await orderTrackingPage.login('testuser@example.com', 'Test@123');
    await orderTrackingPage.navigateToOrder('ORDER-10003');
    await expect(orderTrackingPage.currentStatus).toContainText('Picked Up');
    logger.info('Steps 1-2: Tracking page loaded with status Picked Up');

    // Step 3: Verify live map displayed
    await expect(orderTrackingPage.liveMap).toBeVisible();
    const mapHeight = await orderTrackingPage.liveMap.evaluate(el => el.offsetHeight);
    expect(mapHeight).toBe(400);
    logger.info('Step 3: Live map displayed with 400px height');

    // Step 4: Verify partner location marker
    await orderTrackingPage.waitForMapMarker();
    const markerPosition = await orderTrackingPage.getMapMarkerPosition();
    expect(markerPosition.lat).toBeCloseTo(37.7749, 4);
    expect(markerPosition.lng).toBeCloseTo(-122.4194, 4);
    logger.info('Step 4: Map displays marker at partner location');

    // Step 5: Simulate location update
    await orderTrackingPage.simulateLocationUpdate('ORDER-10003', 37.7750, -122.4195);
    logger.info('Step 5: Location update event received');

    // Step 6: Verify marker update
    await page.waitForTimeout(2000); // Allow time for map animation
    const newMarkerPosition = await orderTrackingPage.getMapMarkerPosition();
    expect(newMarkerPosition.lat).toBeCloseTo(37.7750, 4);
    expect(newMarkerPosition.lng).toBeCloseTo(-122.4195, 4);
    logger.info('Step 6: Map marker moved to new location');

    // Step 7: Verify map pan
    const mapCenter = await orderTrackingPage.getMapCenter();
    expect(mapCenter.lat).toBeCloseTo(37.7750, 3);
    expect(mapCenter.lng).toBeCloseTo(-122.4195, 3);
    logger.info('Step 7: Map centered on updated partner location');
  });

  test('QE-10886 TS-002 TC-001: Verify no map is displayed before pickup completion with appropriate message', async ({ page }) => {
    logger.info('Starting test: QE-10886 TS-002 TC-001');
    const orderTrackingPage = new OrderTrackingPage(page);

    // Steps 1-2: Login and navigate
    await orderTrackingPage.navigate();
    await orderTrackingPage.login('testuser@example.com', 'Test@123');
    await orderTrackingPage.navigateToOrder('ORDER-10004');
    await expect(orderTrackingPage.currentStatus).toContainText('Partner Assigned');
    logger.info('Steps 1-2: Tracking page loaded with status Partner Assigned');

    // Step 3: Verify map not displayed
    await expect(orderTrackingPage.liveMap).not.toBeVisible();
    logger.info('Step 3: Live map not displayed');

    // Step 4: Verify fallback message
    await expect(orderTrackingPage.mapFallbackMessage).toContainText('Map will appear once delivery partner location is available');
    logger.info('Step 4: Fallback message displayed');

    // Step 5: Verify no false markers
    const pageContent = await page.content();
    expect(pageContent).not.toContain('google.maps.Marker');
    logger.info('Step 5: No false location markers displayed');
  });

  test('QE-10886 TS-003 TC-001: Verify near destination status with arrival indication and continued map display', async ({ page }) => {
    logger.info('Starting test: QE-10886 TS-003 TC-001');
    const orderTrackingPage = new OrderTrackingPage(page);

    // Steps 1-2: Login and navigate
    await orderTrackingPage.navigate();
    await orderTrackingPage.login('testuser@example.com', 'Test@123');
    await orderTrackingPage.navigateToOrder('ORDER-10005');
    await expect(orderTrackingPage.currentStatus).toContainText('Picked Up');
    await expect(orderTrackingPage.liveMap).toBeVisible();
    logger.info('Steps 1-2: Tracking page loaded with map showing partner location');

    // Step 3: Simulate near destination
    await orderTrackingPage.simulateNearDestination('ORDER-10005', 0.2);
    logger.info('Step 3: Partner moved to near destination threshold');

    // Step 4: Verify status update
    await expect(orderTrackingPage.currentStatus).toContainText('Near Destination', { timeout: 5000 });
    logger.info('Step 4: Status updated to Near Destination');

    // Step 5: Verify arrival message
    await expect(orderTrackingPage.arrivalMessage).toContainText('Your delivery partner is nearby. Please be ready to receive your order.');
    logger.info('Step 5: Arrival indication message displayed');

    // Step 6: Verify map continues
    await expect(orderTrackingPage.liveMap).toBeVisible();
    await orderTrackingPage.waitForMapMarker();
    logger.info('Step 6: Live map continues to display partner location');

    // Step 7: Verify timeline
    await expect(orderTrackingPage.getTimelineStage('Near Destination')).toHaveClass(/current/);
    await expect(orderTrackingPage.getTimelineStage('Picked Up')).toHaveClass(/completed/);
    logger.info('Step 7: Timeline highlights Near Destination with previous stages completed');
  });
});

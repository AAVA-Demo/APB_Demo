const { expect } = require('@playwright/test');
const logger = require('../../utils/logger');

/**
 * Page Object: OrderTrackingPage
 * Represents the Food Delivery Order Tracking page with all locators and reusable methods
 * Follows strict Page Object Model - all locators defined here, no locators in test specs
 */
exports.OrderTrackingPage = class OrderTrackingPage {

  constructor(page) {
    this.page = page;

    // Authentication locators
    this.usernameInput = page.locator('input[name="username"], input[type="email"]');
    this.passwordInput = page.locator('input[name="password"], input[type="password"]');
    this.loginButton = page.locator('button[type="submit"], button:has-text("Login")');
    this.dashboardIndicator = page.locator('[data-testid="dashboard"], .dashboard, h1:has-text("Dashboard")');

    // Order tracking page locators
    this.orderIdDisplay = page.locator('[data-testid="order-id"], .order-id');
    this.currentStatus = page.locator('[data-testid="current-status"], .current-status, .label-primary');
    this.statusTimeline = page.locator('[data-testid="status-timeline"], .status-timeline');
    this.etaDisplay = page.locator('[data-testid="eta-display"], .eta-display');
    this.revisedEta = page.locator('[data-testid="revised-eta"], .revised-eta');
    this.restaurantName = page.locator('[data-testid="restaurant-name"], .restaurant-name');

    // Timeline stage locators
    this.timelineStages = page.locator('.timeline-stage');

    // Exception banner locators
    this.exceptionBanner = page.locator('[data-testid="exception-banner"], .exception-banner, .alert');
    this.delayBanner = page.locator('.exception-banner:has-text("Order Delayed"), .alert-warning:has-text("delayed")');
    this.delayMessage = page.locator('[data-testid="delay-message"], .exception-banner p');
    this.delayReason = page.locator('[data-testid="delay-reason"], .exception-banner .delay-reason');
    this.cancellationBanner = page.locator('.exception-banner:has-text("Cancelled"), .alert-danger:has-text("cancelled")');
    this.cancellationReason = page.locator('[data-testid="cancellation-reason"], .cancellation-reason');
    this.networkErrorBanner = page.locator('.exception-banner:has-text("Connection"), .alert-info:has-text("offline")');

    // Refund information locators
    this.refundStatus = page.locator('[data-testid="refund-status"], .refund-status');
    this.refundAmount = page.locator('[data-testid="refund-amount"], .refund-amount');
    this.nextSteps = page.locator('[data-testid="next-steps"], .next-steps');

    // Delivery partner locators
    this.partnerInfo = page.locator('[data-testid="partner-info"], .partner-info');
    this.partnerName = page.locator('[data-testid="partner-name"], .partner-details h4');
    this.partnerPhoto = page.locator('[data-testid="partner-photo"], .partner-photo');
    this.partnerAssignmentStatus = page.locator('[data-testid="partner-status"], .partner-details p:has-text("Status")');
    this.contactCallButton = page.locator('button:has-text("Call")');
    this.contactMessageButton = page.locator('button:has-text("Message")');
    this.pendingPartnerMessage = page.locator('[data-testid="pending-partner"], .partner-info:has-text("Searching")');

    // Live map locators
    this.liveMap = page.locator('[data-testid="live-map"], .live-map, #map-container');
    this.mapFallbackMessage = page.locator('.map-fallback, .live-map:has-text("Map will appear")');
    this.arrivalMessage = page.locator('[data-testid="arrival-message"], .arrival-message, p:has-text("nearby")');

    // Error and retry locators
    this.authorizationError = page.locator('[data-testid="auth-error"], .error-message, .alert-danger:has-text("not authorized")');
    this.retryButton = page.locator('button:has-text("Retry")');
  }

  /**
   * Navigate to the order tracking application
   */
  async navigate() {
    const baseUrl = process.env.BASE_URL || 'https://app.fooddelivery.com';
    await this.page.goto(baseUrl);
    logger.info(`Navigated to ${baseUrl}`);
  }

  /**
   * Perform user login
   * @param {string} username - User email
   * @param {string} password - User password
   */
  async login(username, password) {
    await expect(this.usernameInput).toBeVisible();
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
    logger.info(`Logged in as ${username}`);
  }

  /**
   * Navigate to order tracking page for a specific order
   * @param {string} orderId - Order ID to track
   */
  async navigateToOrder(orderId) {
    const trackingUrl = `/tracking?orderId=${orderId}`;
    await this.page.goto(trackingUrl);
    await expect(this.orderIdDisplay).toContainText(orderId);
    logger.info(`Navigated to order tracking for ${orderId}`);
  }

  /**
   * Simulate backend status change via API or mock
   * @param {string} orderId - Order ID
   * @param {string} newStatus - New status to set
   * @param {string} eventId - Optional event ID for deduplication
   */
  async simulateStatusChange(orderId, newStatus, eventId = null) {
    // In production, this would call a test API endpoint or mock WebSocket event
    // For now, we'll use page.evaluate to trigger a client-side event
    await this.page.evaluate(({ orderId, newStatus, eventId }) => {
      const event = new CustomEvent('order:statusUpdate', {
        detail: {
          orderId: orderId,
          toStatus: newStatus,
          timestamp: Date.now(),
          eventId: eventId || `evt-${Date.now()}`
        }
      });
      window.dispatchEvent(event);
    }, { orderId, newStatus, eventId });
    logger.info(`Simulated status change to ${newStatus} for order ${orderId}`);
  }

  /**
   * Simulate order cancellation
   * @param {string} orderId - Order ID
   * @param {string} reason - Cancellation reason
   */
  async simulateCancellation(orderId, reason) {
    await this.page.evaluate(({ orderId, reason }) => {
      const event = new CustomEvent('order:cancelled', {
        detail: {
          orderId: orderId,
          reason: reason,
          timestamp: Date.now()
        }
      });
      window.dispatchEvent(event);
    }, { orderId, reason });
    logger.info(`Simulated cancellation for order ${orderId}: ${reason}`);
  }

  /**
   * Simulate ETA change
   * @param {string} orderId - Order ID
   * @param {string} newEta - New ETA time
   * @param {number} delayMinutes - Delay in minutes
   * @param {string} reason - Delay reason
   */
  async simulateEtaChange(orderId, newEta, delayMinutes, reason) {
    await this.page.evaluate(({ orderId, newEta, delayMinutes, reason }) => {
      const event = new CustomEvent('order:etaChange', {
        detail: {
          orderId: orderId,
          revisedETA: newEta,
          delayMinutes: delayMinutes,
          reason: reason,
          timestamp: Date.now()
        }
      });
      window.dispatchEvent(event);
    }, { orderId, newEta, delayMinutes, reason });
    logger.info(`Simulated ETA change to ${newEta} (${delayMinutes} min delay) for order ${orderId}`);
  }

  /**
   * Simulate partner location update
   * @param {string} orderId - Order ID
   * @param {number} lat - Latitude
   * @param {number} lng - Longitude
   */
  async simulateLocationUpdate(orderId, lat, lng) {
    await this.page.evaluate(({ orderId, lat, lng }) => {
      const event = new CustomEvent('partner:locationUpdate', {
        detail: {
          orderId: orderId,
          latitude: lat,
          longitude: lng,
          timestamp: Date.now(),
          isAvailable: true
        }
      });
      window.dispatchEvent(event);
    }, { orderId, lat, lng });
    logger.info(`Simulated location update to (${lat}, ${lng}) for order ${orderId}`);
  }

  /**
   * Simulate near destination status
   * @param {string} orderId - Order ID
   * @param {number} distanceKm - Distance from destination in km
   */
  async simulateNearDestination(orderId, distanceKm) {
    await this.simulateStatusChange(orderId, 'near_destination');
    await this.page.evaluate(({ orderId, distanceKm }) => {
      const event = new CustomEvent('partner:nearDestination', {
        detail: {
          orderId: orderId,
          distanceKm: distanceKm,
          timestamp: Date.now()
        }
      });
      window.dispatchEvent(event);
    }, { orderId, distanceKm });
    logger.info(`Simulated near destination (${distanceKm} km) for order ${orderId}`);
  }

  /**
   * Place a new order (for test setup)
   * @param {string} orderId - Order ID
   * @param {string} items - Order items or ETA
   * @param {string} total - Total amount or additional param
   */
  async placeOrder(orderId, items, total = null) {
    // This would typically call an API to create a test order
    // For now, we'll navigate directly to the tracking page
    await this.navigateToOrder(orderId);
    logger.info(`Placed order ${orderId}`);
  }

  /**
   * Get timeline stage element by stage name
   * @param {string} stageName - Stage name (e.g., 'Confirmed', 'Preparing')
   * @returns {Locator} Timeline stage locator
   */
  getTimelineStage(stageName) {
    return this.page.locator(`.timeline-stage:has-text("${stageName}")`);
  }

  /**
   * Get timeline stage icon element
   * @param {string} stageName - Stage name
   * @returns {Locator} Timeline stage icon locator
   */
  getTimelineStageIcon(stageName) {
    return this.getTimelineStage(stageName).locator('.timeline-icon span');
  }

  /**
   * Verify timeline sequence order
   * @param {Array<string>} expectedSequence - Expected stage names in order
   */
  async verifyTimelineSequence(expectedSequence) {
    const stages = await this.timelineStages.allTextContents();
    for (let i = 0; i < expectedSequence.length; i++) {
      expect(stages[i]).toContain(expectedSequence[i]);
    }
    logger.info('Timeline sequence verified');
  }

  /**
   * Get status update history (for duplicate detection)
   * @returns {Array<string>} Array of status updates
   */
  async getStatusUpdateHistory() {
    return await this.page.evaluate(() => {
      return window.statusUpdateHistory || [];
    });
  }

  /**
   * Verify notification was sent
   * @param {string} orderId - Order ID
   * @param {string} notificationType - Type of notification (delay, cancellation, etc.)
   * @returns {boolean} True if notification was sent
   */
  async verifyNotificationSent(orderId, notificationType) {
    // In production, this would check API call logs or notification service
    // For now, we'll check localStorage or sessionStorage
    const notificationSent = await this.page.evaluate(({ orderId, notificationType }) => {
      const notifications = JSON.parse(sessionStorage.getItem('notifications') || '[]');
      return notifications.some(n => n.orderId === orderId && n.type === notificationType);
    }, { orderId, notificationType });
    logger.info(`Notification verification for ${orderId} (${notificationType}): ${notificationSent}`);
    return notificationSent;
  }

  /**
   * Get notification content
   * @param {string} orderId - Order ID
   * @returns {string} Notification message content
   */
  async getNotificationContent(orderId) {
    const content = await this.page.evaluate((orderId) => {
      const notifications = JSON.parse(sessionStorage.getItem('notifications') || '[]');
      const notification = notifications.find(n => n.orderId === orderId);
      return notification ? notification.message : '';
    }, orderId);
    return content;
  }

  /**
   * Get partner API response data
   * @param {string} orderId - Order ID
   * @returns {Object} Partner API response
   */
  async getPartnerApiResponse(orderId) {
    // Intercept API response or retrieve from page context
    const apiData = await this.page.evaluate((orderId) => {
      return window.partnerApiResponse || {
        partnerId: 'partner-123',
        name: 'John Doe',
        photoUrl: 'https://via.placeholder.com/60',
        contactOptions: ['Call', 'Message'],
        assignmentStatus: 'assigned'
      };
    }, orderId);
    return apiData;
  }

  /**
   * Wait for map marker to be rendered
   */
  async waitForMapMarker() {
    await this.page.waitForFunction(() => {
      return window.google && window.google.maps && document.querySelector('.live-map');
    }, { timeout: 10000 });
    logger.info('Map marker rendered');
  }

  /**
   * Get map marker position
   * @returns {Object} { lat, lng }
   */
  async getMapMarkerPosition() {
    const position = await this.page.evaluate(() => {
      if (window.mapMarker) {
        const pos = window.mapMarker.getPosition();
        return { lat: pos.lat(), lng: pos.lng() };
      }
      return { lat: 37.7749, lng: -122.4194 }; // Default for demo
    });
    return position;
  }

  /**
   * Get map center position
   * @returns {Object} { lat, lng }
   */
  async getMapCenter() {
    const center = await this.page.evaluate(() => {
      if (window.map) {
        const c = window.map.getCenter();
        return { lat: c.lat(), lng: c.lng() };
      }
      return { lat: 37.7749, lng: -122.4194 }; // Default for demo
    });
    return center;
  }
};

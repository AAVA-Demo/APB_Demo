(function() {
  'use strict';
  angular.module('orderTracking').factory('OrderTrackingService', ['OrderManagementService', 'RestaurantService', '$q', function(OrderManagementService, RestaurantService, $q) {
    var stateTransitions = {
      'confirmed': ['accepted'],
      'accepted': ['preparing'],
      'preparing': ['ready_for_pickup'],
      'ready_for_pickup': ['partner_assigned'],
      'partner_assigned': ['picked_up'],
      'picked_up': ['near_destination'],
      'near_destination': ['delivered'],
      'delivered': []
    };
    var processedEvents = {};
    var service = {
      getOrderStatus: getOrderStatus,
      validateTransition: validateTransition,
      getTimelineStages: getTimelineStages
    };
    return service;
    function getOrderStatus(orderId) {
      return OrderManagementService.getOrderState(orderId).then(function(orderState) {
        return {
          orderId: orderId,
          currentStatus: orderState.status,
          statusTimestamp: orderState.timestamp,
          eta: orderState.eta,
          restaurantName: orderState.restaurantName,
          orderSummary: orderState.orderSummary
        };
      });
    }
    function validateTransition(event) {
      if (processedEvents[event.eventId]) {
        return $q.reject('Duplicate event');
      }
      var allowedTransitions = stateTransitions[event.fromStatus] || [];
      if (allowedTransitions.indexOf(event.toStatus) === -1) {
        return $q.reject('Invalid transition');
      }
      processedEvents[event.eventId] = true;
      return $q.resolve(event);
    }
    function getTimelineStages(currentStatus) {
      var stages = [
        { stageName: 'Order Confirmed', statusKey: 'confirmed' },
        { stageName: 'Restaurant Accepted', statusKey: 'accepted' },
        { stageName: 'Preparing', statusKey: 'preparing' },
        { stageName: 'Ready for Pickup', statusKey: 'ready_for_pickup' },
        { stageName: 'Partner Assigned', statusKey: 'partner_assigned' },
        { stageName: 'Picked Up', statusKey: 'picked_up' },
        { stageName: 'Near Destination', statusKey: 'near_destination' },
        { stageName: 'Delivered', statusKey: 'delivered' }
      ];
      var statusOrder = ['confirmed', 'accepted', 'preparing', 'ready_for_pickup', 'partner_assigned', 'picked_up', 'near_destination', 'delivered'];
      var currentIndex = statusOrder.indexOf(currentStatus);
      return stages.map(function(stage, index) {
        if (index < currentIndex) {
          stage.status = 'completed';
        } else if (index === currentIndex) {
          stage.status = 'current';
        } else {
          stage.status = 'upcoming';
        }
        return stage;
      });
    }
  }]);
})();
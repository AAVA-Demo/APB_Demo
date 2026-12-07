(function() {
  'use strict';
  angular.module('orderTracking').controller('OrderStatusController', ['$scope', '$stateParams', 'OrderTrackingService', 'RealtimeEventService', 'AnalyticsService', 'DeliveryPartnerService', 'LocationStreamService', 'ETAService', 'OrderManagementService', 'NotificationService', 'SupportService', function($scope, $stateParams, OrderTrackingService, RealtimeEventService, AnalyticsService, DeliveryPartnerService, LocationStreamService, ETAService, OrderManagementService, NotificationService, SupportService) {
    var vm = this;
    vm.orderId = $stateParams.orderId || 'ORDER-12345';
    vm.orderStatus = null;
    vm.timelineStages = [];
    vm.partnerInfo = null;
    vm.partnerLocation = null;
    vm.exception = null;
    vm.isLoading = true;
    vm.contactSupport = contactSupport;
    init();
    function init() {
      loadOrderStatus();
      subscribeToUpdates();
      AnalyticsService.logTrackingEngagement(vm.orderId);
    }
    function loadOrderStatus() {
      OrderTrackingService.getOrderStatus(vm.orderId).then(function(status) {
        vm.orderStatus = status;
        vm.timelineStages = OrderTrackingService.getTimelineStages(status.currentStatus);
        vm.isLoading = false;
        if (['partner_assigned', 'picked_up', 'near_destination'].indexOf(status.currentStatus) !== -1) {
          loadPartnerInfo();
        }
        checkForExceptions();
      });
    }
    function subscribeToUpdates() {
      RealtimeEventService.subscribeToOrderUpdates(vm.orderId);
      $scope.$on('order:statusUpdate', function(event, data) {
        OrderTrackingService.validateTransition(data).then(function() {
          vm.orderStatus.currentStatus = data.toStatus;
          vm.orderStatus.statusTimestamp = data.timestamp;
          vm.timelineStages = OrderTrackingService.getTimelineStages(data.toStatus);
          if (data.toStatus === 'ready_for_pickup') {
            $scope.$apply();
          }
          if (['partner_assigned', 'picked_up'].indexOf(data.toStatus) !== -1) {
            loadPartnerInfo();
          }
        });
      });
    }
    function loadPartnerInfo() {
      DeliveryPartnerService.getPartnerInfo(vm.orderId).then(function(partner) {
        vm.partnerInfo = partner;
        if (partner.assignmentStatus === 'picked_up') {
          subscribeToLocation();
        }
      });
    }
    function subscribeToLocation() {
      LocationStreamService.subscribeToLocation(vm.orderId);
      $scope.$on('partner:locationUpdate', function(event, location) {
        vm.partnerLocation = location;
        $scope.$apply();
      });
    }
    function checkForExceptions() {
      OrderManagementService.getOrderState(vm.orderId).then(function(state) {
        if (state.exceptionFlag) {
          handleException(state.exceptionFlag);
        }
      });
    }
    function handleException(exceptionType) {
      if (exceptionType === 'delay') {
        ETAService.getRevisedETA(vm.orderId).then(function(eta) {
          vm.exception = {
            exceptionType: 'delay',
            message: 'Your order is delayed by approximately ' + eta.delayMinutes + ' minutes.',
            severity: 'warning',
            revisedETA: eta.estimatedArrival,
            delayReason: 'High order volume'
          };
          NotificationService.triggerDelayAlert(vm.orderId, eta.estimatedArrival);
          AnalyticsService.logException(vm.orderId, 'delay', 'warning');
        });
      } else if (exceptionType === 'cancellation') {
        OrderManagementService.getCancellationInfo(vm.orderId).then(function(info) {
          vm.exception = {
            exceptionType: 'cancellation',
            message: 'Your order has been cancelled. ' + info.cancellationReason,
            severity: 'error',
            cancellationInfo: info
          };
          NotificationService.triggerCancellationAlert(vm.orderId, info.cancellationReason);
          AnalyticsService.logException(vm.orderId, 'cancellation', 'error');
        });
      }
    }
    function contactSupport() {
      var exceptionType = vm.exception ? vm.exception.exceptionType : 'general';
      SupportService.routeToSupport(vm.orderId, exceptionType);
      AnalyticsService.logSupportContact(vm.orderId, exceptionType);
    }
    $scope.$on('$destroy', function() {
      RealtimeEventService.disconnect();
      LocationStreamService.disconnect();
    });
  }]);
})();
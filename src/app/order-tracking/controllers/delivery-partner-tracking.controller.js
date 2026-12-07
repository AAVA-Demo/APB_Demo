(function() {
  'use strict';
  angular.module('orderTracking').controller('DeliveryPartnerTrackingController', ['$scope', 'DeliveryPartnerService', 'LocationStreamService', 'ETAService', function($scope, DeliveryPartnerService, LocationStreamService, ETAService) {
    var vm = this;
    vm.orderId = $scope.orderId;
    vm.partnerInfo = null;
    vm.partnerLocation = null;
    vm.eta = null;
    vm.isMapVisible = false;
    init();
    function init() {
      loadPartnerInfo();
      subscribeToLocation();
      loadETA();
    }
    function loadPartnerInfo() {
      DeliveryPartnerService.getPartnerInfo(vm.orderId).then(function(partner) {
        vm.partnerInfo = partner;
        if (partner.assignmentStatus === 'picked_up') {
          vm.isMapVisible = true;
        }
      });
    }
    function subscribeToLocation() {
      LocationStreamService.subscribeToLocation(vm.orderId);
      $scope.$on('partner:locationUpdate', function(event, location) {
        vm.partnerLocation = location;
        if (location.isAvailable) {
          vm.isMapVisible = true;
        }
      });
    }
    function loadETA() {
      ETAService.getDeliveryETA(vm.orderId).then(function(eta) {
        vm.eta = eta;
      });
    }
  }]);
})();
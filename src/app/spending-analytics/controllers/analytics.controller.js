(function() {
  'use strict';
  angular.module('spendingAnalytics').controller('AnalyticsController', ['AnalyticsService', 'AuthService', '$scope', function(AnalyticsService, AuthService, $scope) {
    var vm = this;
    vm.analytics = null;
    vm.isLoading = true;
    vm.error = null;
    function init() {
      AuthService.validateSession().then(function(session) {
        return AnalyticsService.getSpendingAnalytics(session.userId);
      }).then(function(analytics) {
        vm.analytics = analytics;
        vm.isLoading = false;
        $scope.$apply();
      }).catch(function(error) {
        vm.error = 'Failed to load analytics data';
        vm.isLoading = false;
        $scope.$apply();
      });
    }
    init();
  }]);
})();
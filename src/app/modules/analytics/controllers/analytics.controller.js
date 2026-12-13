(function() {
  'use strict';
  angular.module('creditCard.analytics').controller('AnalyticsController', ['$scope', 'AnalyticsService', function($scope, AnalyticsService) {
    var vm = this;
    vm.analyticsSummary = null;
    vm.selectedCategory = null;
    vm.selectedCard = null;
    vm.loading = true;
    vm.error = null;
    vm.filterByCategory = filterByCategory;
    vm.filterByCard = filterByCard;
    activate();
    function activate() {
      loadAnalytics();
    }
    function loadAnalytics() {
      vm.loading = true;
      var dateRange = { from: new Date('2026-01-01'), to: new Date() };
      AnalyticsService.aggregateData(dateRange).then(function(summary) {
        vm.analyticsSummary = summary;
        vm.loading = false;
        vm.error = null;
        $scope.$broadcast('analyticsDataLoaded', summary);
      }).catch(function(error) {
        vm.error = 'Failed to load analytics data';
        vm.loading = false;
      });
    }
    function filterByCategory(category) {
      vm.selectedCategory = category;
      if (vm.analyticsSummary) {
        $scope.$broadcast('categoryFilterChanged', category);
      }
    }
    function filterByCard(cardId) {
      vm.selectedCard = cardId;
      if (vm.analyticsSummary) {
        $scope.$broadcast('cardFilterChanged', cardId);
      }
    }
  }]);
})();
(function() {
  'use strict';
  angular.module('creditCardApp').config(['$routeProvider', '$locationProvider', function($routeProvider, $locationProvider) {
    $routeProvider
      .when('/dashboard', {
        templateUrl: 'src/app/dashboard/dashboard-overview.html',
        controller: 'DashboardOverviewController',
        controllerAs: 'vm'
      })
      .when('/dashboard/kpi', {
        templateUrl: 'src/app/dashboard/kpi-dashboard.html',
        controller: 'KpiDashboardController',
        controllerAs: 'vm'
      })
      .when('/cards', {
        templateUrl: 'src/app/cards/card-list.html',
        controller: 'CardListController',
        controllerAs: 'vm'
      })
      .when('/cards/:cardId', {
        templateUrl: 'src/app/cards/card-detail.html',
        controller: 'CardDetailController',
        controllerAs: 'vm'
      })
      .when('/analytics', {
        templateUrl: 'src/app/analytics/insights.html',
        controller: 'InsightsController',
        controllerAs: 'vm'
      })
      .when('/analytics/spending', {
        templateUrl: 'src/app/analytics/spending-analytics.html',
        controller: 'SpendingAnalyticsController',
        controllerAs: 'vm'
      })
      .otherwise({
        redirectTo: '/dashboard'
      });
  }]);
})();
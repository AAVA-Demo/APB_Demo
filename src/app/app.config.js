(function() {
  'use strict';
  angular.module('creditCardApp').config(['$routeProvider', '$locationProvider', '$httpProvider', function($routeProvider, $locationProvider, $httpProvider) {
    $routeProvider
      .when('/', { redirectTo: '/dashboard' })
      .when('/dashboard', { templateUrl: 'src/app/dashboard/dashboard.html', controller: 'DashboardController', controllerAs: 'vm' })
      .when('/kpi-dashboard', { templateUrl: 'src/app/kpi-dashboard/kpi-dashboard.html', controller: 'KPIDashboardController', controllerAs: 'vm' })
      .when('/transactions', { templateUrl: 'src/app/transaction-management/transaction-management.html', controller: 'TransactionManagementController', controllerAs: 'vm' })
      .when('/transactions/:id', { templateUrl: 'src/app/transaction-management/transaction-details.html', controller: 'TransactionManagementController', controllerAs: 'vm' })
      .when('/cards', { templateUrl: 'src/app/card-management/card-management.html', controller: 'CardManagementController', controllerAs: 'vm' })
      .when('/cards/:id', { templateUrl: 'src/app/card-management/card-details.html', controller: 'CardManagementController', controllerAs: 'vm' })
      .when('/analytics', { templateUrl: 'src/app/analytics/analytics.html', controller: 'AnalyticsController', controllerAs: 'vm' })
      .when('/insights', { templateUrl: 'src/app/spending-insights/spending-insights.html', controller: 'SpendingInsightsController', controllerAs: 'vm' })
      .otherwise({ redirectTo: '/' });
    $httpProvider.interceptors.push('AuthInterceptor');
  }]);
  angular.module('creditCardApp').factory('AuthInterceptor', ['$q', '$window', function($q, $window) {
    return {
      request: function(config) {
        var token = $window.localStorage.getItem('authToken');
        if (token) { config.headers.Authorization = 'Bearer ' + token; }
        return config;
      },
      responseError: function(rejection) {
        if (rejection.status === 401) { $window.location.href = '#/login'; }
        return $q.reject(rejection);
      }
    };
  }]);
})();
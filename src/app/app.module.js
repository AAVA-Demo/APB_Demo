(function() {
  'use strict';
  angular.module('creditCardApp', ['ngRoute', 'ngAnimate', 'creditCardDashboard', 'cardManagement', 'spendingAnalytics'])
    .config(['$routeProvider', '$httpProvider', function($routeProvider, $httpProvider) {
      $routeProvider
        .when('/dashboard', {
          templateUrl: 'src/app/dashboard/views/dashboard.html',
          controller: 'DashboardController',
          controllerAs: 'vm'
        })
        .when('/cards', {
          templateUrl: 'src/app/cardManagement/views/cardManagement.html',
          controller: 'CardManagementController',
          controllerAs: 'vm'
        })
        .when('/analytics', {
          templateUrl: 'src/app/analytics/views/analytics.html',
          controller: 'AnalyticsController',
          controllerAs: 'vm'
        })
        .otherwise({ redirectTo: '/dashboard' });
      $httpProvider.interceptors.push(['$q', '$window', function($q, $window) {
        return {
          request: function(config) {
            var token = $window.sessionStorage.getItem('authToken');
            if (token) {
              config.headers.Authorization = 'Bearer ' + token;
            }
            return config;
          },
          responseError: function(rejection) {
            if (rejection.status === 401) {
              $window.location.href = '#!/login';
            }
            return $q.reject(rejection);
          }
        };
      }]);
    }]);
  angular.module('creditCardDashboard', []);
  angular.module('cardManagement', []);
  angular.module('spendingAnalytics', []);
})();
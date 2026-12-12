(function() {
  'use strict';
  angular.module('creditCardApp')
    .constant('API_CONFIG', {
      baseUrl: '/api',
      timeout: 30000
    })
    .constant('AUTH_CONFIG', {
      tokenKey: 'cc_auth_token',
      sessionTimeout: 3600000
    })
    .constant('CATEGORY_CONFIG', {
      categories: [
        'Food & Dining',
        'Fuel',
        'Shopping',
        'Travel',
        'Entertainment',
        'Utilities',
        'Healthcare',
        'Education',
        'Miscellaneous'
      ],
      mccMapping: {
        '5411': 'Food & Dining',
        '5812': 'Food & Dining',
        '5541': 'Fuel',
        '5311': 'Shopping',
        '3000-3999': 'Travel',
        '7832': 'Entertainment',
        '4900': 'Utilities',
        '8011': 'Healthcare',
        '8211': 'Education'
      }
    })
    .config(['$routeProvider', '$locationProvider', function($routeProvider, $locationProvider) {
      $routeProvider
        .when('/dashboard', {
          templateUrl: 'src/app/dashboard/views/dashboard.html',
          controller: 'DashboardController',
          controllerAs: 'vm'
        })
        .when('/cards', {
          templateUrl: 'src/app/card-management/views/card-list.html',
          controller: 'CardListController',
          controllerAs: 'vm'
        })
        .when('/cards/:cardId', {
          templateUrl: 'src/app/card-management/views/card-detail.html',
          controller: 'CardDetailController',
          controllerAs: 'vm'
        })
        .when('/analytics', {
          templateUrl: 'src/app/analytics/views/analytics.html',
          controller: 'AnalyticsController',
          controllerAs: 'vm'
        })
        .otherwise({
          redirectTo: '/dashboard'
        });
    }])
    .run(['$http', 'AUTH_CONFIG', function($http, AUTH_CONFIG) {
      var token = localStorage.getItem(AUTH_CONFIG.tokenKey);
      if (token) {
        $http.defaults.headers.common['Authorization'] = 'Bearer ' + token;
      }
    }]);
})();
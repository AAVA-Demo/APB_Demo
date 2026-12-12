(function() {
  'use strict';
  angular.module('creditCardApp')
    .constant('API_CONFIG', {
      baseUrl: '/api',
      timeout: 10000
    })
    .constant('TOKEN_STORAGE', {
      key: 'auth_token'
    })
    .config(['$routeProvider', '$httpProvider', function($routeProvider, $httpProvider) {
      $routeProvider
        .when('/dashboard', {
          templateUrl: 'src/app/dashboard/views/dashboard.html',
          controller: 'DashboardController',
          controllerAs: 'vm',
          resolve: {
            kpiData: ['KPICalculationService', function(KPICalculationService) {
              return KPICalculationService.calculateKPIs();
            }]
          }
        })
        .when('/cards', {
          templateUrl: 'src/app/card-management/views/card-management.html',
          controller: 'CardManagementController',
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
      $httpProvider.interceptors.push('HttpInterceptor');
    }])
    .factory('HttpInterceptor', ['$q', '$window', 'TOKEN_STORAGE', function($q, $window, TOKEN_STORAGE) {
      return {
        request: function(config) {
          var token = $window.localStorage.getItem(TOKEN_STORAGE.key);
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
    }])
    .run(['$rootScope', 'AuthService', function($rootScope, AuthService) {
      $rootScope.$on('$routeChangeStart', function(event, next) {
        if (!AuthService.isAuthenticated() && next.$$route && next.$$route.originalPath !== '/login') {
          event.preventDefault();
          AuthService.mockLogin();
        }
      });
    }]);
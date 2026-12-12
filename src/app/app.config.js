(function() {
  'use strict';
  angular.module('creditCardApp')
    .config(['$routeProvider', '$locationProvider', '$httpProvider', function($routeProvider, $locationProvider, $httpProvider) {
      $routeProvider
        .when('/dashboard', {
          templateUrl: 'src/app/modules/dashboard/views/dashboard.html',
          controller: 'dashboardController',
          controllerAs: 'vm'
        })
        .when('/cards', {
          templateUrl: 'src/app/modules/cardManagement/views/cardList.html',
          controller: 'cardListController',
          controllerAs: 'vm'
        })
        .when('/cards/:cardId', {
          templateUrl: 'src/app/modules/cardManagement/views/cardDetail.html',
          controller: 'cardDetailController',
          controllerAs: 'vm'
        })
        .when('/analytics', {
          templateUrl: 'src/app/modules/analytics/views/analytics.html',
          controller: 'analyticsController',
          controllerAs: 'vm'
        })
        .otherwise({
          redirectTo: '/dashboard'
        });
      $httpProvider.interceptors.push('authInterceptor');
    }])
    .factory('authInterceptor', ['$window', '$q', function($window, $q) {
      return {
        request: function(config) {
          var token = $window.localStorage.getItem('authToken');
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
    .run(['$rootScope', 'authService', function($rootScope, authService) {
      $rootScope.$on('$routeChangeStart', function(event, next) {
        if (!authService.isAuthenticated() && next.$$route && next.$$route.originalPath !== '/login') {
          event.preventDefault();
          authService.mockLogin();
        }
      });
    }]);
})();
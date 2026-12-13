(function() {
  'use strict';
  angular.module('creditCardApp')
    .constant('API_CONFIG', {
      baseUrl: 'https://api.creditcard.demo/v1',
      timeout: 10000
    })
    .run(['$rootScope', '$location', 'AuthFactory', function($rootScope, $location, AuthFactory) {
      $rootScope.$on('$routeChangeStart', function(event, next) {
        if (next.$$route && next.$$route.requireAuth && !AuthFactory.isAuthenticated()) {
          event.preventDefault();
          $location.path('/login');
        }
      });
    }]);
})();
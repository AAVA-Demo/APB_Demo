(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .service('DashboardService', ['$http', function($http) {
      var service = this;
      service.refreshData = function() {
        return $http.post('/api/kpi/refresh');
      };
    }]);
})();
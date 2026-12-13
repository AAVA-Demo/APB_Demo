(function() {
  'use strict';
  angular.module('dashboardModule')
    .service('DashboardService', ['ApiGatewayService', 'KpiDataFactory', '$q', function(ApiGatewayService, KpiDataFactory, $q) {
      var self = this;
      self.loadKpiData = function() {
        return ApiGatewayService.getKpiData()
          .then(function(rawData) {
            return KpiDataFactory.process(rawData);
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      };
      self.refreshKpiData = function() {
        return self.loadKpiData();
      };
    }]);
})();
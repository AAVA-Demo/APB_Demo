(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .service('DashboardService', ['KpiApiFactory', '$q', 'NotificationService', function(KpiApiFactory, $q, NotificationService) {
      let cachedKpis = null;
      this.getKPIs = function() {
        return KpiApiFactory.fetchKPIs()
          .then(function(kpis) {
            cachedKpis = kpis;
            return kpis;
          })
          .catch(function(error) {
            if (cachedKpis) {
              NotificationService.error('Unable to refresh data. Showing cached data.');
              return cachedKpis;
            }
            NotificationService.error('Failed to load KPI data.');
            return $q.reject(error);
          });
      };
      this.refreshKPIs = function() {
        return this.getKPIs();
      };
    }]);
})();
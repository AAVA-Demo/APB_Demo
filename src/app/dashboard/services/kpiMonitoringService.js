(function() {
  'use strict';
  angular.module('dashboard.module').service('kpiMonitoringService', KpiMonitoringService);
  KpiMonitoringService.$inject = ['transactionProcessingFactory', 'creditCardDataFactory', 'kpiCalculationService', '$q'];
  function KpiMonitoringService(transactionProcessingFactory, creditCardDataFactory, kpiCalculationService, $q) {
    var vm = this;
    var cachedKPIs = null;
    vm.loadKPIs = loadKPIs;
    vm.refreshKPIs = refreshKPIs;
    function loadKPIs() {
      return $q.all({
        monthlySpend: transactionProcessingFactory.getMonthlySpend(),
        cardData: creditCardDataFactory.getCreditCardData()
      }).then(function(results) {
        var kpis = kpiCalculationService.calculateKPIs(results.monthlySpend, results.cardData);
        cachedKPIs = kpis;
        return kpis;
      }).catch(function(err) {
        return $q.reject(err);
      });
    }
    function refreshKPIs() {
      return loadKPIs();
    }
  }
})();
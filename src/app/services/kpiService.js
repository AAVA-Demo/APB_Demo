(function() {
'use strict';
angular.module('creditCardApp').service('kpiService', KpiService);
KpiService.$inject = ['dataAggregationService', '$filter'];
function KpiService(dataAggregationService, $filter) {
var vm = this;
vm.calculateKPIs = calculateKPIs;
function calculateKPIs(aggregatedData) {
return {
monthlySpend: aggregatedData.totalMonthlySpend,
totalCreditLimit: aggregatedData.totalCreditLimit,
availableCredit: aggregatedData.totalAvailableCredit,
outstandingAmount: aggregatedData.totalCurrentBalance,
lastUpdated: new Date()
};
}
}
})();
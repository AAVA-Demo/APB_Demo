(function() {
'use strict';
angular.module('ccDashboardModule').service('KpiAggregationService', ['ApiService', '$q', function(ApiService, $q) {
this.getKpiData = function() {
return ApiService.get('/dashboard/kpis').then(function(data) {
return {
monthlySpend: data.monthlySpend || 0,
totalCreditLimit: data.totalCreditLimit || 0,
availableCredit: data.availableCredit || 0,
outstandingAmount: data.outstandingAmount || 0,
lastUpdated: new Date(data.lastUpdated || Date.now())
};
}).catch(function(error) {
console.error('Error fetching KPI data:', error);
return $q.reject(error);
});
};
}]);
})();
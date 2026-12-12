(function() {
'use strict';
angular.module('dashboardModule').service('KPIAggregationService', [function() {
var self = this;
self.calculateKPIs = function(cards) {
if (!cards || cards.length === 0) {
return {totalMonthlySpend: 0, totalCreditLimit: 0, totalAvailableCredit: 0, totalOutstandingAmount: 0, overallUtilization: 0, cardCount: 0};
}
var kpi = cards.reduce(function(acc, card) {
acc.totalMonthlySpend += card.monthlySpend || 0;
acc.totalCreditLimit += card.creditLimit || 0;
acc.totalAvailableCredit += card.availableCredit || 0;
acc.totalOutstandingAmount += card.outstandingAmount || 0;
return acc;
}, {totalMonthlySpend: 0, totalCreditLimit: 0, totalAvailableCredit: 0, totalOutstandingAmount: 0});
kpi.cardCount = cards.length;
kpi.overallUtilization = kpi.totalCreditLimit > 0 ? ((kpi.totalCreditLimit - kpi.totalAvailableCredit) / kpi.totalCreditLimit * 100).toFixed(2) : 0;
return kpi;
};
}]);
})();
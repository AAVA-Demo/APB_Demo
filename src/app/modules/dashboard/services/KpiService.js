(function() {
'use strict';
angular.module('creditCardApp')
.service('KpiService', ['CreditCardApiFactory', '$q', function(CreditCardApiFactory, $q) {
var self = this;
self.fetchKpiData = function() {
return CreditCardApiFactory.getAllCards()
.then(function(cards) {
var kpiData = {
monthlySpend: 0,
totalCreditLimit: 0,
availableCredit: 0,
outstandingAmount: 0,
lastUpdated: new Date()
};
angular.forEach(cards, function(card) {
kpiData.monthlySpend += card.monthlySpend || 0;
kpiData.totalCreditLimit += card.creditLimit || 0;
kpiData.outstandingAmount += card.balance || 0;
});
kpiData.availableCredit = kpiData.totalCreditLimit - kpiData.outstandingAmount;
return kpiData;
})
.catch(function(error) {
return $q.reject(error);
});
};
}]);
})();
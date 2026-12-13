(function(){
'use strict';
angular.module('creditCardDashboard').service('KpiAggregationService',KpiAggregationService);
KpiAggregationService.$inject=['$q','CreditCardDataFactory','TransactionProcessingService'];
function KpiAggregationService($q,CreditCardDataFactory,TransactionProcessingService){
var service={getKpiData:getKpiData};
return service;
function getKpiData(){
var deferred=$q.defer();
var promises={
cards:CreditCardDataFactory.fetchAllCards(),
monthlySpend:TransactionProcessingService.getMonthlySpend(),
outstanding:TransactionProcessingService.getOutstandingAmount()
};
$q.all(promises).then(function(results){
var cards=results.cards||[];
var totalCreditLimit=0;
var availableCredit=0;
for(var i=0;i<cards.length;i++){
totalCreditLimit+=cards[i].creditLimit||0;
availableCredit+=cards[i].availableCredit||0;
}
var kpiData={
monthlySpend:results.monthlySpend||0,
totalCreditLimit:totalCreditLimit,
availableCredit:availableCredit,
outstandingAmount:results.outstanding||0,
lastUpdated:new Date()
};
deferred.resolve(kpiData);
}).catch(function(error){
deferred.reject(error);
});
return deferred.promise;
}
}
})();
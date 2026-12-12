(function(){
'use strict';
angular.module('creditCardApp').service('KpiAggregationService',['CreditCardDataFactory','TransactionService','$q','$interval',KpiAggregationService]);
function KpiAggregationService(CreditCardDataFactory,TransactionService,$q,$interval){
var self=this;
self.fetchKpiData=function(){
var deferred=$q.defer();
$q.all([
CreditCardDataFactory.getCreditCards(),
TransactionService.getMonthlySpend()
]).then(function(results){
var cards=results[0];
var monthlySpend=results[1];
var totalCreditLimit=0;
var availableCredit=0;
var outstandingAmount=0;
angular.forEach(cards,function(card){
totalCreditLimit+=card.creditLimit||0;
availableCredit+=card.availableCredit||0;
outstandingAmount+=card.currentBalance||0;
});
var kpiData={
monthlySpend:monthlySpend,
totalCreditLimit:totalCreditLimit,
availableCredit:availableCredit,
outstandingAmount:outstandingAmount,
lastUpdated:new Date()
};
deferred.resolve(kpiData);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
self.startAutoRefresh=function(callback,intervalMs){
return $interval(function(){
self.fetchKpiData().then(callback);
},intervalMs||10000);
};
}
})();
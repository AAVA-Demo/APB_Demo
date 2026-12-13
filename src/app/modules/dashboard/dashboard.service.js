(function(){
'use strict';
angular.module('app.dashboard').service('KpiAggregationService',KpiAggregationService);
KpiAggregationService.$inject=['CreditCardDataFactory','$q'];
function KpiAggregationService(CreditCardDataFactory,$q){
this.fetchKPIs=function(){
var deferred=$q.defer();
CreditCardDataFactory.getCreditCardData().then(function(cards){
var kpiData={monthlySpend:0,totalCreditLimit:0,availableCredit:0,outstandingAmount:0,lastUpdated:new Date()};
angular.forEach(cards,function(card){
kpiData.monthlySpend+=card.monthlySpend||0;
kpiData.totalCreditLimit+=card.creditLimit||0;
kpiData.availableCredit+=card.availableCredit||0;
kpiData.outstandingAmount+=card.outstandingBalance||0;});
deferred.resolve(kpiData);},function(error){
deferred.reject(error);});
return deferred.promise;};
}
})();
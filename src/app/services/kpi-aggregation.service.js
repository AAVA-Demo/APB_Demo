(function(){
'use strict';
angular.module('creditCardApp').service('KPIAggregationService',['CreditCardDataService','$q',function(CreditCardDataService,$q){
var self=this;
self.getDashboardKPIs=function(){
return CreditCardDataService.fetchAllCards().then(function(cards){
var kpis={totalMonthlySpend:0,totalCreditLimit:0,totalAvailableCredit:0,totalOutstanding:0,cards:cards};
cards.forEach(function(card){
kpis.totalMonthlySpend+=card.monthlySpend||0;
kpis.totalCreditLimit+=card.creditLimit||0;
kpis.totalAvailableCredit+=card.availableCredit||0;
kpis.totalOutstanding+=card.outstandingAmount||0;
});
return kpis;
},function(error){
return $q.reject(error);
});
};
}]);
})();
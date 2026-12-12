(function(){
'use strict';
angular.module('creditCardApp')
.service('KpiAggregationService',['CreditCardDataService','$q',function(CreditCardDataService,$q){
this.getAggregatedKPIs=function(){
return CreditCardDataService.getAllCreditCards().then(function(cards){
var kpis={totalMonthlySpend:0,aggregatedCreditLimit:0,totalAvailableCredit:0,totalOutstanding:0,lastUpdated:new Date()};
if(cards&&cards.length>0){
cards.forEach(function(card){
kpis.totalMonthlySpend+=(card.monthlySpend||0);
kpis.aggregatedCreditLimit+=(card.totalLimit||0);
kpis.totalAvailableCredit+=(card.availableCredit||0);
kpis.totalOutstanding+=(card.outstandingAmount||0);
});
}
return kpis;
},function(error){
return $q.reject(error);
});
};
}]);
})();
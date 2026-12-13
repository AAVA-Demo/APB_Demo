(function(){
'use strict';
angular.module('creditCardApp').service('KPIAggregationService',['CreditCardDataService','$q',function(CreditCardDataService,$q){
this.getKPIs=function(userId){
return CreditCardDataService.getAllCards(userId).then(function(cards){
const kpi={totalMonthlySpend:0,totalCreditLimit:0,totalAvailableCredit:0,totalOutstanding:0,cardCount:cards.length,lastUpdated:new Date()};
cards.forEach(function(card){
kpi.totalMonthlySpend+=card.monthlySpend;
kpi.totalCreditLimit+=card.creditLimit;
kpi.totalAvailableCredit+=card.availableCredit;
kpi.totalOutstanding+=card.outstandingAmount;
});
return kpi;
});
};
}]);
})();
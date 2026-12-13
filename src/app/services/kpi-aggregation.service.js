(function(){
'use strict';
angular.module('creditCardApp').service('KPIAggregationService',['CreditCardDataFactory','CreditCalculationService','$q',function(CreditCardDataFactory,CreditCalculationService,$q){
var self=this;
this.getConsolidatedKPIs=function(){
return CreditCardDataFactory.fetchAllCreditCards().then(function(cards){
var kpis={totalMonthlySpend:0,totalCreditLimit:0,totalAvailableCredit:0,totalOutstanding:0,cardCount:cards.length};
cards.forEach(function(card){
kpis.totalMonthlySpend+=card.monthlySpend||0;
kpis.totalCreditLimit+=card.creditLimit||0;
kpis.totalOutstanding+=card.outstandingAmount||0;
var available=CreditCalculationService.calculateAvailableCredit(card);
kpis.totalAvailableCredit+=available;
});
return kpis;
});
};
}]);
})();
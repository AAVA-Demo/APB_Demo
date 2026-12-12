(function(){
'use strict';
angular.module('creditCardApp').service('KpiCalculationService',['CreditCardDataFactory','$q',function(CreditCardDataFactory,$q){
var self=this;
self.getKpis=function(){
return CreditCardDataFactory.fetchAllCards().then(function(cards){
var kpis={totalMonthlySpend:0,totalCreditLimit:0,totalAvailableCredit:0,totalOutstanding:0,cardCount:cards.length,lastRefreshed:new Date()};
angular.forEach(cards,function(card){
kpis.totalMonthlySpend+=(card.monthlySpend||0);
kpis.totalCreditLimit+=(card.creditLimit||0);
kpis.totalAvailableCredit+=(card.availableCredit||0);
kpis.totalOutstanding+=(card.outstandingAmount||0);});
return kpis;});};
}]);
})();
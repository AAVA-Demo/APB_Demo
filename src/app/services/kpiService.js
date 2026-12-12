(function(){
'use strict';
angular.module('creditCardApp').service('kpiService',['creditCardDataFactory','$q',function(creditCardDataFactory,$q){
this.getKPISummary=function(){
return creditCardDataFactory.fetchAllCards().then(function(cards){
const summary={
totalMonthlySpend:0,
totalCreditLimit:0,
totalAvailableCredit:0,
totalOutstanding:0,
cardCount:cards.length
};
cards.forEach(function(card){
summary.totalMonthlySpend+=card.monthlySpend;
summary.totalCreditLimit+=card.creditLimit;
summary.totalAvailableCredit+=card.availableCredit;
summary.totalOutstanding+=card.outstandingAmount;
});
return summary;
});
};
}]);
})();
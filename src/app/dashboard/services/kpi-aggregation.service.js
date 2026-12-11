(function(){
'use strict';
angular.module('dashboard.module').service('KPIAggregationService',['$q','CreditCardDataFactory','TransactionProcessingFactory','AuthService',function($q,CreditCardDataFactory,TransactionProcessingFactory,AuthService){
var self=this;
self.aggregateKPIs=function(){
return AuthService.verifyUser().then(function(userId){
return $q.all({
cards:CreditCardDataFactory.getAllCards(userId),
transactions:TransactionProcessingFactory.getMonthlySpend(userId)
}).then(function(results){
var cards=results.cards;
var monthlySpend=results.transactions.monthlySpend||0;
var totalCreditLimit=0;
var totalAvailableCredit=0;
var totalOutstanding=0;
cards.forEach(function(card){
totalCreditLimit+=card.creditLimit||0;
totalAvailableCredit+=card.availableCredit||0;
totalOutstanding+=card.outstandingAmount||0;
});
return {
monthlySpend:monthlySpend,
totalCreditLimit:totalCreditLimit,
totalAvailableCredit:totalAvailableCredit,
totalOutstanding:totalOutstanding
};
});
});
};
}]);
})();
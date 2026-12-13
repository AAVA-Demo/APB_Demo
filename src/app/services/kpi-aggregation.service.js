(function(){
'use strict';
angular.module('creditCardApp')
.service('KPIAggregationService',['CreditCardDataService','TransactionDataService','$q',function(CreditCardDataService,TransactionDataService,$q){
var self=this;
self.fetchKPIs=function(){
return $q.all({
cards:CreditCardDataService.getAllCards(),
transactions:TransactionDataService.getMonthlyTransactions()
}).then(function(data){
var cards=data.cards;
var transactions=data.transactions;
var monthlySpend=transactions.reduce(function(sum,t){return sum+t.amount;},0);
var totalCreditLimit=cards.reduce(function(sum,c){return sum+c.creditLimit;},0);
var availableCredit=cards.reduce(function(sum,c){return sum+c.availableCredit;},0);
var outstandingAmount=cards.reduce(function(sum,c){return sum+c.outstandingAmount;},0);
var creditUtilization=totalCreditLimit>0?(outstandingAmount/totalCreditLimit)*100:0;
return{
monthlySpend:monthlySpend,
totalCreditLimit:totalCreditLimit,
availableCredit:availableCredit,
outstandingAmount:outstandingAmount,
creditUtilization:creditUtilization,
lastRefreshed:new Date()
};
});
};
self.computePortfolioKPIs=function(cards,transactions){
var monthlySpend=transactions?transactions.reduce(function(sum,t){return sum+t.amount;},0):0;
var totalCreditLimit=cards.reduce(function(sum,c){return sum+c.creditLimit;},0);
var availableCredit=cards.reduce(function(sum,c){return sum+c.availableCredit;},0);
var outstandingAmount=cards.reduce(function(sum,c){return sum+c.outstandingAmount;},0);
return{
totalCards:cards.length,
monthlySpend:monthlySpend,
totalCreditLimit:totalCreditLimit,
availableCredit:availableCredit,
totalOutstanding:outstandingAmount,
creditUtilization:totalCreditLimit>0?(outstandingAmount/totalCreditLimit)*100:0
};
};
}]);
})();
(function(){
'use strict';
angular.module('ccDashboardModule').service('kpiCalculatorService',['creditCardDataFactory','transactionDataFactory','$q',function(creditCardDataFactory,transactionDataFactory,$q){
var self=this;
self.calculateKPIs=function(){
var promises={cards:creditCardDataFactory.getAllCards(),transactions:transactionDataFactory.getMonthlyTransactions()};
return $q.all(promises).then(function(results){
var cards=results.cards||[];
var transactions=results.transactions||[];
var totalCreditLimit=cards.reduce(function(sum,card){return sum+(card.creditLimit||0);},0);
var outstandingAmount=cards.reduce(function(sum,card){return sum+(card.currentBalance||0);},0);
var availableCredit=cards.reduce(function(sum,card){return sum+(card.availableBalance||0);},0);
var monthlySpend=transactions.reduce(function(sum,trans){return sum+(trans.amount||0);},0);
return{monthlySpend:monthlySpend,totalCreditLimit:totalCreditLimit,availableCredit:availableCredit,outstandingAmount:outstandingAmount,lastUpdated:new Date()};}).catch(function(error){
return $q.reject(error);});};
}]);
})();
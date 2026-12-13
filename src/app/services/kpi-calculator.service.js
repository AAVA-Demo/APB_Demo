(function(){
'use strict';
angular.module('creditCardApp').service('KPICalculator',[function(){
var self=this;
self.computeKPIs=function(cards,transactions){
var monthlySpend=transactions.reduce(function(sum,t){return sum+t.amount;},0);
var totalCreditLimit=cards.reduce(function(sum,c){return sum+c.creditLimit;},0);
var availableCredit=cards.reduce(function(sum,c){return sum+c.availableCredit;},0);
var outstandingAmount=cards.reduce(function(sum,c){return sum+c.outstandingAmount;},0);
return{monthlySpend:monthlySpend,totalCreditLimit:totalCreditLimit,availableCredit:availableCredit,outstandingAmount:outstandingAmount};
};
self.calculateTotalCreditLimit=function(cards){
return cards.reduce(function(sum,c){return sum+c.creditLimit;},0);
};
self.calculateAvailableCredit=function(cards){
return cards.reduce(function(sum,c){return sum+c.availableCredit;},0);
};
self.calculateOutstandingAmount=function(cards){
return cards.reduce(function(sum,c){return sum+c.outstandingAmount;},0);
};
self.calculateMonthlySpend=function(transactions){
return transactions.reduce(function(sum,t){return sum+t.amount;},0);
};
}]);
})();
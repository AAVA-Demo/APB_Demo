(function(){
'use strict';
angular.module('creditCardApp').service('KPIService',['CreditCardDataFactory','$q',function(CreditCardDataFactory,$q){
var self=this;
self.calculateKPIs=function(){
return CreditCardDataFactory.getAllCardBalances().then(function(balances){
var totalCreditLimit=balances.reduce(function(sum,card){return sum+card.creditLimit;},0);
var outstandingAmount=balances.reduce(function(sum,card){return sum+card.currentBalance;},0);
var monthlySpend=balances.reduce(function(sum,card){return sum+card.monthlySpend;},0);
var availableCredit=totalCreditLimit-outstandingAmount;
return{
monthlySpend:monthlySpend,
totalCreditLimit:totalCreditLimit,
availableCredit:availableCredit,
outstandingAmount:outstandingAmount,
lastUpdated:new Date()
};
});
};
}]);
})();
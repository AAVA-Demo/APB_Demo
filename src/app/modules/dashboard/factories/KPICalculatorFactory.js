(function(){
'use strict';
angular.module('dashboard.module').factory('KPICalculatorFactory',[function(){
var factory={calculateKPIs:calculateKPIs};
return factory;
function calculateKPIs(cards,transactions){
var totalCreditLimit=cards.reduce(function(sum,card){return sum+card.creditLimit;},0);
var totalOutstanding=cards.reduce(function(sum,card){return sum+card.outstandingAmount;},0);
var monthlySpend=transactions.reduce(function(sum,txn){return sum+txn.amount;},0);
var availableCredit=totalCreditLimit-totalOutstanding;
return{monthlySpend:monthlySpend,totalCreditLimit:totalCreditLimit,availableCredit:availableCredit,totalOutstanding:totalOutstanding};
}
}]);
})();
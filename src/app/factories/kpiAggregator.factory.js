(function(){
'use strict';
angular.module('creditCardDashboard').factory('KPIAggregatorFactory',[function(){
return{
aggregateKPIs:function(cards,transactions){
var totalCreditLimit=cards.reduce(function(sum,card){return sum+card.creditLimit;},0);
var totalAvailableCredit=cards.reduce(function(sum,card){return sum+card.availableCredit;},0);
var totalOutstanding=cards.reduce(function(sum,card){return sum+card.outstandingAmount;},0);
var monthlySpend=transactions.reduce(function(sum,txn){return sum+txn.amount;},0);
return{
monthlySpend:monthlySpend,
totalCreditLimit:totalCreditLimit,
totalAvailableCredit:totalAvailableCredit,
totalOutstanding:totalOutstanding
};
}
};
}]);
})();
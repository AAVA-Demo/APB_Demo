(function(){
'use strict';
angular.module('dashboardModule').service('KPIAggregationService',[function(){
this.aggregateKPIs=function(cards,transactions){
const monthlySpend=transactions.reduce((sum,t)=>sum+t.amount,0);
const totalCreditLimit=cards.reduce((sum,c)=>sum+c.creditLimit,0);
const availableCredit=cards.reduce((sum,c)=>sum+c.availableCredit,0);
const outstandingAmount=cards.reduce((sum,c)=>sum+c.balance,0);
return{
monthlySpend:monthlySpend,
totalCreditLimit:totalCreditLimit,
availableCredit:availableCredit,
outstandingAmount:outstandingAmount,
lastRefreshed:new Date(),
cardCount:cards.length
};
};
}]);
})();
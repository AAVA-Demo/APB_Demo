(function(){
'use strict';
angular.module('dashboard').factory('CreditCardDataFactory',[function(){
const factory={};
factory.calculateUtilization=function(cards){
return cards.map(function(card){
const utilization=((card.outstandingAmount/card.creditLimit)*100).toFixed(2);
return angular.extend({},card,{utilizationPercentage:parseFloat(utilization)});
});
};
factory.aggregateKPIs=function(cards){
const totals=cards.reduce(function(acc,card){
acc.totalCreditLimit+=card.creditLimit;
acc.totalAvailableCredit+=card.availableCredit;
acc.totalOutstanding+=card.outstandingAmount;
acc.totalMonthlySpend+=card.monthlySpend;
return acc;
},{totalCreditLimit:0,totalAvailableCredit:0,totalOutstanding:0,totalMonthlySpend:0});
return totals;
};
return factory;
}]);
})();
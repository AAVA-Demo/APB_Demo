(function(){
'use strict';
angular.module('creditCardApp')
.service('KPIAggregationService',[function(){
var self=this;
self.computeKPIs=function(cards){
var totalCreditLimit=0;
var totalAvailableCredit=0;
var totalOutstanding=0;
var monthlySpend=0;
angular.forEach(cards,function(card){
totalCreditLimit+=(card.creditLimit||0);
totalAvailableCredit+=(card.availableCredit||0);
totalOutstanding+=(card.outstandingAmount||card.balance||0);
monthlySpend+=(card.monthlySpend||0);
});
return{
monthlySpend:monthlySpend,
totalCreditLimit:totalCreditLimit,
totalAvailableCredit:totalAvailableCredit,
totalOutstanding:totalOutstanding,
lastRefresh:new Date()
};
};
}]);
})();
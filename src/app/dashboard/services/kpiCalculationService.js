(function(){
'use strict';
angular.module('dashboardModule').service('KpiCalculationService',[function(){
var self=this;
self.calculateKpis=function(cards,transactions){
var totalCreditLimit=cards.reduce(function(sum,card){return sum+(card.creditLimit||0);},0);
var outstandingAmount=cards.reduce(function(sum,card){return sum+(card.outstandingBalance||0);},0);
var availableCredit=totalCreditLimit-outstandingAmount;
var monthlySpend=transactions.reduce(function(sum,txn){return sum+(txn.amount||0);},0);
return{monthlySpend:monthlySpend,totalCreditLimit:totalCreditLimit,availableCredit:availableCredit,outstandingAmount:outstandingAmount};
};
}]);
})();
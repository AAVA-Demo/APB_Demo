(function(){
'use strict';
angular.module('creditCardApp').service('KPICalculationService',[function(){
var self=this;
self.computeKPIs=function(cardSummaries,monthlySpend){
var totalCreditLimit=0,availableCredit=0,outstandingAmount=0;
cardSummaries.forEach(function(card){
totalCreditLimit+=card.creditLimit;
availableCredit+=card.availableCredit;
outstandingAmount+=card.outstandingAmount;
});
return{monthlySpend:monthlySpend.totalSpend,totalCreditLimit:totalCreditLimit,availableCredit:availableCredit,outstandingAmount:outstandingAmount,lastUpdated:new Date().toISOString()};
};
}]);
KPICalculationService.$inject=[];
})();
(function(){
'use strict';
angular.module('app.services').service('KPIService',KPIService);
KPIService.$inject=[];
function KPIService(){
var vm=this;
vm.aggregateKPIs=function(cards,monthlySpend){
var totalCreditLimit=0;
var totalOutstanding=0;
var availableCredit=0;
cards.forEach(function(card){
totalCreditLimit+=card.creditLimit;
totalOutstanding+=card.outstandingBalance;
availableCredit+=card.availableCredit;
});
return{
monthlySpend:monthlySpend||0,
totalCreditLimit:totalCreditLimit,
availableCredit:availableCredit,
outstandingAmount:totalOutstanding,
lastUpdated:new Date()
};
};
}
})();
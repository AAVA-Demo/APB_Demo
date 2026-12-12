(function(){
'use strict';
angular.module('dashboardModule').service('KPICalculationService',[function(){
const self=this;
self.calculateKPIs=function(cards,transactions){
let totalCreditLimit=0;
let totalAvailableCredit=0;
let totalOutstanding=0;
let cardCount=cards.length;
cards.forEach(function(card){
totalCreditLimit+=card.creditLimit||0;
totalAvailableCredit+=card.availableCredit||0;
totalOutstanding+=card.outstandingAmount||0;
});
let monthlySpend=0;
transactions.forEach(function(txn){
monthlySpend+=txn.amount||0;
});
return{
monthlySpend:monthlySpend,
totalCreditLimit:totalCreditLimit,
totalAvailableCredit:totalAvailableCredit,
totalOutstanding:totalOutstanding,
cardCount:cardCount
};
};
}]);
})();
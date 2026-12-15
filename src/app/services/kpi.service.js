(function(){
'use strict';
angular.module('creditCardApp').service('KPIService',['$q','$filter',function($q,$filter){
this.calculateKPIs=function(cards){
if(!cards||!cards.length){
return {
totalMonthlySpend:0,
totalCreditLimit:0,
totalAvailableCredit:0,
totalOutstanding:0,
cards:[]
};
}
var kpis=cards.reduce(function(acc,card){
acc.totalMonthlySpend+=(card.monthlySpend||0);
acc.totalCreditLimit+=(card.creditLimit||0);
acc.totalAvailableCredit+=(card.availableCredit||0);
acc.totalOutstanding+=(card.outstandingAmount||0);
return acc;
},{
totalMonthlySpend:0,
totalCreditLimit:0,
totalAvailableCredit:0,
totalOutstanding:0
});
kpis.cards=cards;
return kpis;
};
}]);
})();
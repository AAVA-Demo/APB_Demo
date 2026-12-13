(function(){
'use strict';
angular.module('creditCardApp').service('DashboardKPIService',['$q',function($q){
var self=this;
self.aggregateKPIs=function(cards){
if(!cards||!cards.length){
return{
totalMonthlySpend:0,
totalCreditLimit:0,
totalAvailableCredit:0,
totalOutstanding:0,
cardCount:0
};
}
var kpis={
totalMonthlySpend:0,
totalCreditLimit:0,
totalAvailableCredit:0,
totalOutstanding:0,
cardCount:cards.length
};
cards.forEach(function(card){
kpis.totalMonthlySpend+=card.monthlySpend||0;
kpis.totalCreditLimit+=card.totalCreditLimit||0;
kpis.totalAvailableCredit+=card.availableCredit||0;
kpis.totalOutstanding+=card.outstandingAmount||0;
});
return kpis;
};
}]);
})();
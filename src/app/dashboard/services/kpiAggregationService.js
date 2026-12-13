(function(){
'use strict';
angular.module('creditCardApp').service('kpiAggregationService',[function(){
this.calculateKPIs=function(cards){
if(!cards||cards.length===0){
return{monthlySpend:0,totalCreditLimit:0,availableCredit:0,outstandingAmount:0};
}
const kpis=cards.reduce(function(acc,card){
acc.monthlySpend+=card.currentMonthSpend||0;
acc.totalCreditLimit+=card.creditLimit||0;
acc.availableCredit+=card.availableCredit||0;
acc.outstandingAmount+=card.outstandingAmount||0;
return acc;
},{monthlySpend:0,totalCreditLimit:0,availableCredit:0,outstandingAmount:0});
return kpis;
};
}]);
})();
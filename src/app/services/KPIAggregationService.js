(function(){
'use strict';
angular.module('creditCardApp').service('KPIAggregationService',[function(){
this.calculateKPIs=function(cards){
if(!cards||cards.length===0){
return{monthlySpend:0,totalCreditLimit:0,availableCredit:0,outstandingAmount:0,lastRefreshed:new Date()};
}
const kpis=cards.reduce((acc,card)=>{
acc.monthlySpend+=card.monthlySpend||0;
acc.totalCreditLimit+=card.creditLimit||0;
acc.availableCredit+=card.availableCredit||0;
acc.outstandingAmount+=card.outstandingAmount||0;
return acc;},{monthlySpend:0,totalCreditLimit:0,availableCredit:0,outstandingAmount:0});
kpis.lastRefreshed=new Date();
return kpis;
};
}]);
})();
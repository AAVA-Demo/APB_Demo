(function(){
'use strict';
angular.module('creditCardApp').service('kpiAggregationService',[function(){
this.calculateKPIs=function(cards){
if(!cards||cards.length===0){
return{totalMonthlySpend:0,totalCreditLimit:0,totalAvailableCredit:0,totalOutstandingAmount:0,cardCount:0};
}
const kpis=cards.reduce((acc,card)=>{
acc.totalMonthlySpend+=(card.currentMonthSpend||0);
acc.totalCreditLimit+=(card.creditLimit||0);
acc.totalAvailableCredit+=(card.availableCredit||0);
acc.totalOutstandingAmount+=(card.outstandingBalance||0);
return acc;
},{totalMonthlySpend:0,totalCreditLimit:0,totalAvailableCredit:0,totalOutstandingAmount:0});
kpis.cardCount=cards.length;
return kpis;
};
}]);
})();
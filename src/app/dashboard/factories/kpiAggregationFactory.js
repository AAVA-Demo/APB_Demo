(function(){
'use strict';
angular.module('creditCard.dashboard').factory('KpiAggregationFactory',[function(){
return{
aggregateKpis:function(cards){
if(!cards||cards.length===0){
return{monthlySpend:0,totalCreditLimit:0,availableCredit:0,outstandingAmount:0};
}
var kpis=cards.reduce(function(acc,card){
acc.monthlySpend+=(card.monthlySpend||0);
acc.totalCreditLimit+=(card.totalCreditLimit||0);
acc.availableCredit+=(card.availableCredit||0);
acc.outstandingAmount+=(card.outstandingAmount||0);
return acc;
},{monthlySpend:0,totalCreditLimit:0,availableCredit:0,outstandingAmount:0});
return kpis;
}
};
}]);
})();
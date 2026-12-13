(function(){
'use strict';
angular.module('creditCardApp')
.factory('kpiCalculator',[function(){
return{
calculateAggregates:function(kpiData){
if(!kpiData||!Array.isArray(kpiData.cards)){
return{
monthlySpend:0,
totalCreditLimit:0,
availableCredit:0,
outstandingAmount:0
};
}
var aggregated=kpiData.cards.reduce(function(acc,card){
acc.monthlySpend+=(card.monthlySpend||0);
acc.totalCreditLimit+=(card.creditLimit||0);
acc.availableCredit+=(card.availableCredit||0);
acc.outstandingAmount+=(card.outstandingBalance||0);
return acc;
},{monthlySpend:0,totalCreditLimit:0,availableCredit:0,outstandingAmount:0});
return aggregated;
},
calculateCreditUtilization:function(availableCredit,totalLimit){
if(!totalLimit||totalLimit===0)return 0;
return((totalLimit-availableCredit)/totalLimit*100).toFixed(2);
}
};
}]);
})();
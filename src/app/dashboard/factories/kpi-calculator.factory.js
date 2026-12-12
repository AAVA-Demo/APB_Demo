(function(){
'use strict';
angular.module('app.dashboard').factory('KPICalculatorFactory',[function(){
return{
calculateKPIs:function(cardDataArray){
if(!cardDataArray||cardDataArray.length===0){
return{totalMonthlySpend:0,totalCreditLimit:0,totalAvailableCredit:0,totalOutstandingAmount:0,utilizationPercentage:0};
}
var kpi=cardDataArray.reduce(function(acc,card){
acc.totalMonthlySpend+=card.monthlySpend||0;
acc.totalCreditLimit+=card.creditLimit||0;
acc.totalAvailableCredit+=card.availableCredit||0;
acc.totalOutstandingAmount+=card.outstandingAmount||0;
return acc;
},{totalMonthlySpend:0,totalCreditLimit:0,totalAvailableCredit:0,totalOutstandingAmount:0});
kpi.utilizationPercentage=kpi.totalCreditLimit>0?((kpi.totalOutstandingAmount/kpi.totalCreditLimit)*100).toFixed(2):0;
return kpi;
}
};
}]);
})();
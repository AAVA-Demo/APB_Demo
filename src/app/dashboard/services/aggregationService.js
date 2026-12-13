(function(){
'use strict';
angular.module('creditCardApp').factory('aggregationService',[function(){
return{
calculateKPIs:function(cards){
if(!cards||cards.length===0){
return{totalCreditLimit:0,totalAvailableCredit:0,totalOutstanding:0,totalMonthlySpend:0};
}
const kpis=cards.reduce(function(acc,card){
acc.totalCreditLimit+=card.totalLimit||0;
acc.totalAvailableCredit+=card.availableCredit||0;
acc.totalOutstanding+=card.outstandingAmount||0;
acc.totalMonthlySpend+=card.monthlySpend||0;
return acc;
},{totalCreditLimit:0,totalAvailableCredit:0,totalOutstanding:0,totalMonthlySpend:0});
return kpis;
}
};
}]);
})();
(function(){
'use strict';
angular.module('creditCardApp').factory('KpiAggregatorFactory',[function(){
return{
calculateKpis:function(cards){
if(!cards||cards.length===0){
return{monthlySpend:0,totalCreditLimit:0,availableCredit:0,outstandingAmount:0};
}
var monthlySpend=0;
var totalCreditLimit=0;
var outstandingAmount=0;
cards.forEach(function(card){
monthlySpend+=(card.monthlySpend||0);
totalCreditLimit+=card.creditLimit;
outstandingAmount+=card.balance;
});
var availableCredit=totalCreditLimit-outstandingAmount;
return{monthlySpend:monthlySpend,totalCreditLimit:totalCreditLimit,availableCredit:availableCredit,outstandingAmount:outstandingAmount};
}
};
}]);
})();
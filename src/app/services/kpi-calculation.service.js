(function(){
'use strict';
angular.module('creditCardApp').factory('KpiCalculationService',[function(){
return{
calculateKPIs:function(cards){
if(!cards||!cards.length){
return{monthlySpend:0,totalCreditLimit:0,totalAvailableCredit:0,totalOutstanding:0,cardCount:0};
}
const totalCreditLimit=cards.reduce((sum,c)=>sum+(c.creditLimit||0),0);
const totalOutstanding=cards.reduce((sum,c)=>sum+(c.outstandingAmount||0),0);
const totalAvailableCredit=cards.reduce((sum,c)=>sum+(c.availableCredit||0),0);
const monthlySpend=cards.reduce((sum,c)=>sum+(c.monthlySpend||0),0);
return{monthlySpend,totalCreditLimit,totalAvailableCredit,totalOutstanding,cardCount:cards.length};
}
};
}]);
})();
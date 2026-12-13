(function(){
'use strict';
angular.module('app.dashboard')
.service('KpiCalculatorService',[function(){
var vm=this;
vm.calculateKpis=function(cards){
if(!cards||cards.length===0){
return{totalMonthlySpend:0,totalCreditLimit:0,totalAvailableCredit:0,totalOutstandingAmount:0,cardCount:0,lastRefreshed:new Date()};
}
var totalMonthlySpend=cards.reduce(function(sum,card){return sum+(card.monthlySpend||0);},0);
var totalCreditLimit=cards.reduce(function(sum,card){return sum+(card.creditLimit||0);},0);
var totalAvailableCredit=cards.reduce(function(sum,card){return sum+(card.availableCredit||0);},0);
var totalOutstandingAmount=cards.reduce(function(sum,card){return sum+(card.outstandingAmount||0);},0);
return{totalMonthlySpend:totalMonthlySpend,totalCreditLimit:totalCreditLimit,totalAvailableCredit:totalAvailableCredit,totalOutstandingAmount:totalOutstandingAmount,cardCount:cards.length,lastRefreshed:new Date()};
};
}]);
})();
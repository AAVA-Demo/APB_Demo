(function(){
'use strict';
angular.module('creditCardApp').service('KpiCalculatorService',[function(){
this.calculateKPIs=function(cards,transactions){
const monthlySpend=transactions.reduce((sum,t)=>sum+t.amount,0);
const totalCreditLimit=cards.reduce((sum,c)=>sum+c.creditLimit,0);
const availableCredit=cards.reduce((sum,c)=>sum+c.availableCredit,0);
const outstandingAmount=cards.reduce((sum,c)=>sum+c.outstandingAmount,0);
return{monthlySpend:monthlySpend,totalCreditLimit:totalCreditLimit,availableCredit:availableCredit,outstandingAmount:outstandingAmount};
};
this.calculateMonthlySpend=function(transactions){
return transactions.reduce((sum,t)=>sum+t.amount,0);
};
this.calculateTotalCreditLimit=function(cards){
return cards.reduce((sum,c)=>sum+c.creditLimit,0);
};
this.calculateAvailableCredit=function(cards){
return cards.reduce((sum,c)=>sum+c.availableCredit,0);
};
this.calculateOutstandingAmount=function(cards){
return cards.reduce((sum,c)=>sum+c.outstandingAmount,0);
};
this.computePortfolioKPIs=function(cards,transactions){
return{monthlySpend:this.calculateMonthlySpend(transactions),totalCreditLimit:this.calculateTotalCreditLimit(cards),availableCredit:this.calculateAvailableCredit(cards),outstandingAmount:this.calculateOutstandingAmount(cards),activeCardCount:cards.filter(c=>c.isActive).length,lastUpdated:new Date()};
};
}]);
})();
(function(){
'use strict';
angular.module('creditCardApp').service('DashboardKpiService',['TransactionService','$q',function(TransactionService,$q){
this.getConsolidatedMetrics=function(){
return TransactionService.getAllTransactions().then(transactions=>{
const currentMonth=new Date().getMonth();
const currentYear=new Date().getFullYear();
const monthlyTransactions=transactions.filter(t=>{
const tDate=new Date(t.date);
return tDate.getMonth()===currentMonth&&tDate.getFullYear()===currentYear;
});
const monthlySpend=monthlyTransactions.reduce((sum,t)=>sum+t.amount,0);
return{monthlySpend};
});
};
}]);
})();
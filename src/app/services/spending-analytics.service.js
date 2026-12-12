(function(){
'use strict';
angular.module('creditCardApp').factory('SpendingAnalyticsService',['TransactionCategorizationService','$q',function(TransactionCategorizationService,$q){
return{
getAnalyticsData:function(period){
const endDate=new Date();
let startDate=new Date();
if(period==='12 months'){startDate.setMonth(startDate.getMonth()-12);}
else if(period==='6 months'){startDate.setMonth(startDate.getMonth()-6);}
else{startDate.setMonth(startDate.getMonth()-12);}
return TransactionCategorizationService.getCategorizedTransactions(startDate,endDate).then(transactions=>{
const monthlyMap=new Map();
const categoryMap=new Map();
let totalSpend=0;
transactions.forEach(txn=>{
const monthKey=new Date(txn.date).toLocaleString('default',{month:'short',year:'numeric'});
monthlyMap.set(monthKey,(monthlyMap.get(monthKey)||0)+txn.amount);
categoryMap.set(txn.category,(categoryMap.get(txn.category)||0)+txn.amount);
totalSpend+=txn.amount;
});
const months=Array.from(monthlyMap.keys());
const spendData=Array.from(monthlyMap.values());
const categoryBreakdown=Array.from(categoryMap.entries()).map(([category,amount]]=>({
category:category,
amount:amount,
transactionCount:transactions.filter(t=>t.category===category).length,
percentage:totalSpend>0?(amount/totalSpend*100).toFixed(2):0
}));
return{
monthlyTrends:{months:months,spendData:spendData},
categoryBreakdown:categoryBreakdown,
totalSpend:totalSpend,
period:period
};
}).catch(error=>{
console.error('Error processing analytics data:',error);
return $q.reject(error);});
}
};
}]);
})();
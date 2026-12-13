(function(){
'use strict';
angular.module('analytics').service('AnalyticsService',['TransactionDataFactory','$q',function(TransactionDataFactory,$q){
const CATEGORIES=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
this.getSpendingAnalytics=function(months){
const endDate=new Date();
const startDate=new Date();
startDate.setMonth(startDate.getMonth()-months);
const params={startDate:startDate.toISOString().split('T')[0],endDate:endDate.toISOString().split('T')[0]};
return TransactionDataFactory.fetchTransactions(params).then(transactions=>{
const monthlyTrends={};
const categoryBreakdown={};
let totalSpend=0;
CATEGORIES.forEach(cat=>categoryBreakdown[cat]=0);
transactions.forEach(txn=>{
const month=new Date(txn.transactionDate).toISOString().slice(0,7);
if(!monthlyTrends[month])monthlyTrends[month]=0;
monthlyTrends[month]+=txn.amount;
if(categoryBreakdown.hasOwnProperty(txn.category)){
categoryBreakdown[txn.category]+=txn.amount;
}
totalSpend+=txn.amount;
});
const monthlyTrendsArray=Object.keys(monthlyTrends).sort().map(month=>({
month,totalSpend:monthlyTrends[month]
}));
const categoryBreakdownArray=Object.keys(categoryBreakdown).map(category=>({
category,amount:categoryBreakdown[category],percentage:totalSpend>0?(categoryBreakdown[category]/totalSpend*100):0
}));
return{monthlyTrends:monthlyTrendsArray,categoryBreakdown:categoryBreakdownArray,totalSpend,periodStart:startDate,periodEnd:endDate};
});
};
this.getTransactionsByCategory=function(category){
return TransactionDataFactory.fetchTransactions({category});
};
}]);
})();
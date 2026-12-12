(function(){
'use strict';
angular.module('creditCard.analytics').service('SpendingAggregationService',['TransactionDataService','$q',function(TransactionDataService,$q){
this.getCategorySpend=function(userId){
return TransactionDataService.fetchTransactions(userId).then(function(transactions){
var categoryMap=transactions.reduce(function(acc,t){
if(!acc[t.category]){
acc[t.category]=0;
}
acc[t.category]+=t.amount;
return acc;
},{});
return Object.keys(categoryMap).map(function(cat){
return{category:cat,totalSpend:categoryMap[cat]};
});
},function(err){
return $q.reject(err);
});
};
this.getMonthlyTrends=function(userId){
return TransactionDataService.fetchTransactions(userId).then(function(transactions){
var monthMap=transactions.reduce(function(acc,t){
var monthKey=t.date.getFullYear()+'-'+(''+(t.date.getMonth()+1)).padStart(2,'0');
if(!acc[monthKey]){
acc[monthKey]=0;
}
acc[monthKey]+=t.amount;
return acc;
},{});
var months=Object.keys(monthMap).sort();
return months.map(function(m){
return{month:m,totalSpend:monthMap[m]};
});
},function(err){
return $q.reject(err);
});
};
}]);
})();
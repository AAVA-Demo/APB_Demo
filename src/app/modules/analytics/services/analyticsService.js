(function(){
'use strict';
angular.module('creditCardAnalyticsModule').service('AnalyticsService',['TransactionDataService','KPIService','$http','$q',function(TransactionDataService,KPIService,$q){
this.getSpendingInsights=function(filters){
var deferred=$q.defer();
var startDate=filters.startDate||new Date(new Date().setMonth(new Date().getMonth()-6));
var endDate=filters.endDate||new Date();
TransactionDataService.getTransactions({startDate:startDate,endDate:endDate}).then(function(transactions){
var categorySpending={};
var monthlyTrends={};
var cardWiseSpending={};
transactions.forEach(function(txn){
if(!categorySpending[txn.category]){categorySpending[txn.category]=0;}
categorySpending[txn.category]+=txn.amount;
var month=new Date(txn.date).toLocaleString('default',{month:'short',year:'numeric'});
if(!monthlyTrends[month]){monthlyTrends[month]=0;}
monthlyTrends[month]+=txn.amount;
if(!cardWiseSpending[txn.cardId]){cardWiseSpending[txn.cardId]=0;}
cardWiseSpending[txn.cardId]+=txn.amount;
});
var totalSpend=transactions.reduce(function(sum,txn){return sum+txn.amount;},0);
var categoryArray=Object.keys(categorySpending).map(function(cat){
return{category:cat,total:categorySpending[cat],percentage:(categorySpending[cat]/totalSpend*100).toFixed(2)};
});
var monthlyArray=Object.keys(monthlyTrends).map(function(month){
return{month:month,total:monthlyTrends[month]};
});
var cardArray=Object.keys(cardWiseSpending).map(function(cardId){
return{cardId:cardId,cardName:'Card '+cardId,total:cardWiseSpending[cardId]};
});
var summary={categorySpending:categoryArray,monthlyTrends:monthlyArray,cardWiseSpending:cardArray,dateRange:{startDate:startDate,endDate:endDate}};
deferred.resolve(summary);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();
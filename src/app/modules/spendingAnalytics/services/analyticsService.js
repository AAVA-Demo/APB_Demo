(function(){
'use strict';
angular.module('spendingAnalytics').service('AnalyticsService',['$http','$q','API_CONFIG','CategoryMapperFactory',function($http,$q,API_CONFIG,CategoryMapperFactory){
const self=this;
self.getSpendingInsights=function(cardIds){
const params=cardIds&&cardIds.length?{cardIds:cardIds.join(',')}:{};
return $http.get(API_CONFIG.baseUrl+API_CONFIG.endpoints.transactions,{params:params}).then(function(response){
const transactions=CategoryMapperFactory.mapTransactions(response.data);
const categorySpend=self.aggregateByCategory(transactions);
const cardWiseSpend=self.aggregateByCard(transactions);
return{categorySpend:categorySpend,cardWiseSpend:cardWiseSpend};
},function(error){
return $q.reject(error);});
};
self.aggregateByCategory=function(transactions){
const catMap={};
let totalSpend=0;
transactions.forEach(function(txn){
if(txn.transactionType==='debit'){
const cat=txn.category||'Miscellaneous';
if(!catMap[cat]){catMap[cat]={category:cat,totalSpend:0,transactionCount:0};}
catMap[cat].totalSpend+=txn.amount||0;
catMap[cat].transactionCount++;
totalSpend+=txn.amount||0;
}
});
const result=Object.values(catMap);
result.forEach(function(c){c.percentage=totalSpend>0?(c.totalSpend/totalSpend*100):0;});
return result;
};
self.aggregateByCard=function(transactions){
const cardMap={};
transactions.forEach(function(txn){
if(txn.transactionType==='debit'){
const cid=txn.cardId;
if(!cardMap[cid]){cardMap[cid]={cardId:cid,cardNumber:txn.cardNumber||'Unknown',totalSpend:0,categoryBreakdown:{}};}
cardMap[cid].totalSpend+=txn.amount||0;
const cat=txn.category||'Miscellaneous';
if(!cardMap[cid].categoryBreakdown[cat]){cardMap[cid].categoryBreakdown[cat]={category:cat,totalSpend:0,transactionCount:0};}
cardMap[cid].categoryBreakdown[cat].totalSpend+=txn.amount||0;
cardMap[cid].categoryBreakdown[cat].transactionCount++;
}
});
const result=Object.values(cardMap);
result.forEach(function(c){c.categoryBreakdown=Object.values(c.categoryBreakdown);});
return result;
};
}]);
})();
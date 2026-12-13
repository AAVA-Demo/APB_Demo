(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionDataFactory',['$http','$q','$cacheFactory',function($http,$q,$cacheFactory){
var cache=$cacheFactory('transactionCache');
var apiBase='/api/transactions';
function fetchTransactions(dateRange,cardIds){
var cacheKey='txn_'+dateRange.start+'_'+dateRange.end+'_'+(cardIds||[]).join(',');
var cached=cache.get(cacheKey);
if(cached){return $q.resolve(cached);}
var params={start:dateRange.start,end:dateRange.end};
if(cardIds&&cardIds.length>0){params.cards=cardIds.join(',');}
return $http.get(apiBase,{params:params}).then(function(response){
var transactions=response.data||getMockTransactions();
cache.put(cacheKey,transactions);
return transactions;
},function(error){
console.error('Error fetching transactions:',error);
var mock=getMockTransactions();
cache.put(cacheKey,mock);
return mock;
});
}
function getMockTransactions(){
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
var transactions=[];
var cards=['card1','card2','card3'];
var now=new Date();
for(var m=0;m<12;m++){
var month=new Date(now.getFullYear(),now.getMonth()-m,1);
for(var i=0;i<20;i++){
var day=Math.floor(Math.random()*28)+1;
var txnDate=new Date(month.getFullYear(),month.getMonth(),day);
transactions.push({
transactionId:'txn_'+m+'_'+i,
cardId:cards[Math.floor(Math.random()*cards.length)],
amount:Math.floor(Math.random()*5000)+100,
category:categories[Math.floor(Math.random()*categories.length)],
transactionDate:txnDate.toISOString(),
description:'Transaction '+i
});
}
}
return transactions;
}
return{fetchTransactions:fetchTransactions};
}]);
})();
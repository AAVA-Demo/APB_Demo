(function(){
'use strict';
angular.module('creditCardApp').service('TransactionService',TransactionService);
TransactionService.$inject=['$http','$q','AuthFactory','$cacheFactory'];
function TransactionService($http,$q,AuthFactory,$cacheFactory){
var apiBase='/api/transactions';
var cache=$cacheFactory('transactionCache');
this.getCurrentMonthSpend=function(){
var cacheKey='currentMonthSpend';
var cached=cache.get(cacheKey);
if(cached)return $q.resolve(cached);
var config=AuthFactory.injectAuthHeader({});
return $http.get(apiBase+'/current-month',config).then(function(response){
var data=response.data||mockCurrentMonthSpend();
cache.put(cacheKey,data);
return data;
}).catch(function(error){
console.error('TransactionService.getCurrentMonthSpend error:',error);
var mock=mockCurrentMonthSpend();
cache.put(cacheKey,mock);
return mock;});
};
this.getTransactions=function(startDate,endDate){
var cacheKey='transactions_'+startDate+'_'+endDate;
var cached=cache.get(cacheKey);
if(cached)return $q.resolve(cached);
var config=AuthFactory.injectAuthHeader({params:{startDate:startDate,endDate:endDate}});
return $http.get(apiBase,config).then(function(response){
var data=response.data.transactions||mockTransactions();
cache.put(cacheKey,data);
return data;
}).catch(function(error){
console.error('TransactionService.getTransactions error:',error);
var mock=mockTransactions();
cache.put(cacheKey,mock);
return mock;});
};
function mockCurrentMonthSpend(){
return{currentMonthSpend:25000,previousMonthSpend:22000,percentageChange:13.6};
}
function mockTransactions(){
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
var transactions=[];
for(var i=0;i<100;i++){
var d=new Date();
d.setDate(d.getDate()-Math.floor(Math.random()*365));
transactions.push({transactionId:'T'+i,cardId:'C00'+(Math.floor(Math.random()*3)+1),amount:Math.floor(Math.random()*5000)+100,category:categories[Math.floor(Math.random()*categories.length)],merchant:'Merchant '+i,transactionDate:d.toISOString(),description:'Transaction '+i,transactionType:'Debit'});
}
return transactions;
}
}
})();
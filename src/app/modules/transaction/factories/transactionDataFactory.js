(function(){
'use strict';
angular.module('transaction').factory('transactionDataFactory',['$http','$q','$cacheFactory',TransactionDataFactory]);
function TransactionDataFactory($http,$q,$cacheFactory){
var factory={};
var cache=$cacheFactory('transactionCache');
factory.fetchTransactions=function(filters,pageNumber,pageSize,token){
var deferred=$q.defer();
var cacheKey='transactions_'+JSON.stringify(filters)+'_'+pageNumber+'_'+pageSize;
var cachedData=cache.get(cacheKey);
if(cachedData){
deferred.resolve(cachedData);
return deferred.promise;
}
var params={pageNumber:pageNumber,pageSize:pageSize};
if(filters.cardId)params.cardId=filters.cardId;
if(filters.category)params.category=filters.category;
if(filters.startDate)params.startDate=filters.startDate;
if(filters.endDate)params.endDate=filters.endDate;
if(filters.minAmount)params.minAmount=filters.minAmount;
if(filters.maxAmount)params.maxAmount=filters.maxAmount;
$http({method:'GET',url:'/api/transactions',params:params,headers:{'Authorization':'Bearer '+token}}).then(function(response){
cache.put(cacheKey,response.data);
deferred.resolve(response.data);
}).catch(function(err){
if(err.status===-1){
var mockData=factory.generateMockTransactions(filters,pageNumber,pageSize);
cache.put(cacheKey,mockData);
deferred.resolve(mockData);
}else{
deferred.reject(err);
}
});
return deferred.promise;
};
factory.fetchTransactionById=function(transactionId,token){
var deferred=$q.defer();
var cacheKey='transaction_'+transactionId;
var cachedData=cache.get(cacheKey);
if(cachedData){
deferred.resolve(cachedData);
return deferred.promise;
}
$http({method:'GET',url:'/api/transactions/'+transactionId,headers:{'Authorization':'Bearer '+token}}).then(function(response){
cache.put(cacheKey,response.data);
deferred.resolve(response.data);
}).catch(function(err){
if(err.status===-1){
var mockTransaction=factory.getMockTransactionById(transactionId);
cache.put(cacheKey,mockTransaction);
deferred.resolve(mockTransaction);
}else{
deferred.reject(err);
}
});
return deferred.promise;
};
factory.generateMockTransactions=function(filters,pageNumber,pageSize){
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
var merchants=['Amazon','Starbucks','Shell Gas','Walmart','Delta Airlines','Netflix','City Hospital','Coursera','Target'];
var cards=[{cardId:'CC001',cardName:'Platinum Rewards'},{cardId:'CC002',cardName:'Travel Elite'},{cardId:'CC003',cardName:'Cashback Plus'}];
var allTransactions=[];
for(var i=1;i<=100;i++){
var card=cards[Math.floor(Math.random()*cards.length)];
var category=categories[Math.floor(Math.random()*categories.length)];
var merchant=merchants[Math.floor(Math.random()*merchants.length)];
var amount=Math.floor(Math.random()*5000)+100;
var daysAgo=Math.floor(Math.random()*90);
var date=new Date();
date.setDate(date.getDate()-daysAgo);
allTransactions.push({transactionId:'TXN'+String(i).padStart(5,'0'),cardId:card.cardId,cardName:card.cardName,amount:amount,currency:'INR',merchant:merchant,category:category,date:date,description:category+' purchase at '+merchant,status:Math.random()>0.1?'posted':'pending'});
}
var filtered=allTransactions.filter(function(txn){
if(filters.cardId&&txn.cardId!==filters.cardId)return false;
if(filters.category&&txn.category!==filters.category)return false;
if(filters.minAmount&&txn.amount<filters.minAmount)return false;
if(filters.maxAmount&&txn.amount>filters.maxAmount)return false;
if(filters.startDate&&txn.date<new Date(filters.startDate))return false;
if(filters.endDate&&txn.date>new Date(filters.endDate))return false;
return true;
});
var start=(pageNumber-1)*pageSize;
var end=start+pageSize;
var paged=filtered.slice(start,end);
return{transactions:paged,totalCount:filtered.length,pageNumber:pageNumber,pageSize:pageSize};
};
factory.getMockTransactionById=function(transactionId){
var mockData=factory.generateMockTransactions({},1,100);
var found=mockData.transactions.find(function(txn){return txn.transactionId===transactionId;});
if(found)return found;
return{transactionId:transactionId,cardId:'CC001',cardName:'Platinum Rewards',amount:1250,currency:'INR',merchant:'Sample Merchant',category:'Shopping',date:new Date(),description:'Sample transaction',status:'posted'};
};
return factory;
}
})();
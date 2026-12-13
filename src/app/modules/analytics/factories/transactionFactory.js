(function(){
'use strict';
angular.module('analytics').factory('transactionFactory',['$http','$q',TransactionFactory]);
function TransactionFactory($http,$q){
var factory={};
var cache=null;
factory.fetchTransactions=function(){
var deferred=$q.defer();
if(cache){
deferred.resolve(cache);
return deferred.promise;
}
$http({method:'GET',url:'/api/transactions/all'}).then(function(response){
cache=response.data;
deferred.resolve(cache);
}).catch(function(err){
if(err.status===-1){
var mockData=factory.generateMockTransactions();
cache=mockData;
deferred.resolve(mockData);
}else{
deferred.reject(err);
}
});
return deferred.promise;
};
factory.generateMockTransactions=function(){
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
var merchants=['Amazon','Starbucks','Shell Gas','Walmart','Delta Airlines','Netflix','City Hospital','Coursera','Target'];
var cards=[{cardId:'CC001',cardName:'Platinum Rewards'},{cardId:'CC002',cardName:'Travel Elite'},{cardId:'CC003',cardName:'Cashback Plus'}];
var transactions=[];
for(var i=1;i<=200;i++){
var card=cards[Math.floor(Math.random()*cards.length)];
var category=categories[Math.floor(Math.random()*categories.length)];
var merchant=merchants[Math.floor(Math.random()*merchants.length)];
var amount=Math.floor(Math.random()*5000)+100;
var daysAgo=Math.floor(Math.random()*180);
var date=new Date();
date.setDate(date.getDate()-daysAgo);
transactions.push({transactionId:'TXN'+String(i).padStart(5,'0'),cardId:card.cardId,cardName:card.cardName,amount:amount,currency:'INR',merchant:merchant,category:category,date:date,description:category+' purchase at '+merchant,status:Math.random()>0.1?'posted':'pending'});
}
return transactions;
};
return factory;
}
})();
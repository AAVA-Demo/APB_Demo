(function(){
'use strict';
angular.module('creditCardApp').factory('transactionService',['$http','$q',function($http,$q){
var mockTransactions=[];
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
for(var i=0;i<100;i++){
var monthsAgo=Math.floor(Math.random()*12);
var date=new Date();
date.setMonth(date.getMonth()-monthsAgo);
mockTransactions.push({id:'TXN'+i,cardId:'CARD'+(Math.floor(Math.random()*3)+1),amount:Math.random()*500+10,category:categories[Math.floor(Math.random()*categories.length)],date:date.toISOString(),description:'Transaction '+i,merchant:'Merchant '+i});
}
function fetchSpendData(){
var deferred=$q.defer();
setTimeout(function(){
var total=mockTransactions.filter(function(t){var d=new Date(t.date);return d.getMonth()===new Date().getMonth();}).reduce(function(sum,t){return sum+t.amount;},0);
var outstanding=mockTransactions.reduce(function(sum,t){return sum+t.amount;},0)*0.3;
deferred.resolve({monthlySpend:total,outstandingAmount:outstanding});
},300);
return deferred.promise;
}
function fetchTransactionHistory(months){
var deferred=$q.defer();
setTimeout(function(){
var cutoffDate=new Date();
cutoffDate.setMonth(cutoffDate.getMonth()-months);
var filtered=mockTransactions.filter(function(t){return new Date(t.date)>=cutoffDate;}).map(function(t){return new window.Transaction(t);});
deferred.resolve(filtered);
},400);
return deferred.promise;
}
return{fetchSpendData:fetchSpendData,fetchTransactionHistory:fetchTransactionHistory};
}]);
})();
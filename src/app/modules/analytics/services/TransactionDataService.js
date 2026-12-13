(function(){
'use strict';
angular.module('spendingAnalytics').service('TransactionDataService',TransactionDataService);
TransactionDataService.$inject=['$http','$q','AuthService'];
function TransactionDataService($http,$q,AuthService){
var vm=this;
vm.getTransactions=function(dateRange,cardId){
var deferred=$q.defer();
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
var mockTransactions=[];
for(var i=0;i<1200;i++){
var randomMonth=Math.floor(Math.random()*12);
var date=new Date();
date.setMonth(date.getMonth()-randomMonth);
date.setDate(Math.floor(Math.random()*28)+1);
mockTransactions.push({
transactionId:'T'+String(10000+i),
cardId:cardId||'C00'+String(Math.floor(Math.random()*3)+1),
amount:Math.floor(Math.random()*5000)+100,
merchantName:'Merchant '+i,
category:categories[Math.floor(Math.random()*categories.length)],
transactionDate:date,
description:'Transaction '+i
});
}
var filtered=mockTransactions;
if(dateRange&&dateRange.from&&dateRange.to){
filtered=mockTransactions.filter(function(t){
return t.transactionDate>=dateRange.from&&t.transactionDate<=dateRange.to;
});
}
if(cardId){
filtered=filtered.filter(function(t){return t.cardId===cardId;});
}
setTimeout(function(){
deferred.resolve(filtered);
},600);
return deferred.promise;
};
}
})();
(function(){
'use strict';
angular.module('creditCardApp.analytics')
.factory('TransactionFactory',['$http','$q','AuthFactory',function($http,$q,AuthFactory){
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
var merchants=['Walmart','Shell Gas','Amazon','Delta Airlines','Netflix','Electric Co','CVS Pharmacy','Coursera','Target'];
function generateMockTransactions(count){
var transactions=[];
for(var i=0;i<count;i++){
var date=new Date();
date.setDate(date.getDate()-Math.floor(Math.random()*90));
transactions.push({
transactionId:'txn'+(i+1),
cardId:'c'+(Math.floor(Math.random()*3)+1),
amount:parseFloat((Math.random()*500+10).toFixed(2)),
currency:'USD',
category:categories[Math.floor(Math.random()*categories.length)],
merchantName:merchants[Math.floor(Math.random()*merchants.length)],
transactionDate:date,
description:'Purchase at '+merchants[Math.floor(Math.random()*merchants.length)],
status:Math.random()>0.1?'posted':'pending'
});
}
return transactions;
}
return{
getTransactions:function(dateRange){
var deferred=$q.defer();
setTimeout(function(){
var transactions=generateMockTransactions(150);
if(dateRange&&dateRange.start&&dateRange.end){
transactions=transactions.filter(function(t){
var txnDate=new Date(t.transactionDate);
return txnDate>=dateRange.start&&txnDate<=dateRange.end;
});
}
deferred.resolve(transactions);
},700);
return deferred.promise;
}
};
}]);
})();
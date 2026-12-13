(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionDataFactory',['$http','$q','AuthFactory',function($http,$q,AuthFactory){
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
var mockTransactions=[];
function generateMockTransactions(){
var transactions=[];
var startDate=new Date();
startDate.setMonth(startDate.getMonth()-12);
for(var i=0;i<200;i++){
var txDate=new Date(startDate.getTime()+Math.random()*(Date.now()-startDate.getTime()));
var category=categories[Math.floor(Math.random()*categories.length)];
var amount=Math.floor(Math.random()*5000)+100;
transactions.push({
transactionId:'tx'+i,
cardId:['card001','card002','card003'][Math.floor(Math.random()*3)],
userId:'user123',
amount:amount,
category:category,
transactionDate:txDate,
merchantName:'Merchant '+i,
description:'Transaction '+i
});
}
return transactions;
}
mockTransactions=generateMockTransactions();
return{
getTransactions:function(userId,months){
var deferred=$q.defer();
setTimeout(function(){
var cutoffDate=new Date();
cutoffDate.setMonth(cutoffDate.getMonth()-(months||12));
var filtered=mockTransactions.filter(function(tx){
return tx.userId===userId&&new Date(tx.transactionDate)>=cutoffDate;
});
deferred.resolve(angular.copy(filtered));
},400);
return deferred.promise;
}
};
}]);
})();
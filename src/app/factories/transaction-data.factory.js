(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionDataFactory',['ApiGatewayService','$q',function(ApiGatewayService,$q){
return{
getTransactions:function(startDate,endDate){
var deferred=$q.defer();
ApiGatewayService.get('/transactions?start='+startDate+'&end='+endDate).then(function(data){
var mockTransactions=generateMockTransactions();
deferred.resolve(mockTransactions);
},function(error){
var mockTransactions=generateMockTransactions();
deferred.resolve(mockTransactions);
});
return deferred.promise;
}
};
function generateMockTransactions(){
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
var cards=['c1','c2','c3','c4','c5'];
var transactions=[];
for(var i=0;i<500;i++){
var monthOffset=Math.floor(Math.random()*12);
var date=new Date();
date.setMonth(date.getMonth()-monthOffset);
transactions.push({
transactionId:'txn'+i,
cardId:cards[Math.floor(Math.random()*cards.length)],
cardName:'Card ending '+Math.floor(1000+Math.random()*9000),
amount:Math.random()*500+10,
category:categories[Math.floor(Math.random()*categories.length)],
transactionDate:date.toISOString(),
merchantName:'Merchant '+i,
description:'Transaction '+i
});
}
return transactions;
}
}]);
})();
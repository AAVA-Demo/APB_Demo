(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionDataService',['$http','$q','AuthService',function($http,$q,AuthService){
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
function fetchTransactions(startDate,endDate){
var deferred=$q.defer();
var mockTransactions=[];
for(var i=0;i<50;i++){
var randomCategory=categories[Math.floor(Math.random()*categories.length)];
var randomAmount=Math.floor(Math.random()*5000)+100;
var randomDate=new Date(2026,Math.floor(Math.random()*3),Math.floor(Math.random()*28)+1);
mockTransactions.push({
transactionId:'t'+i,
cardId:'c'+(Math.floor(Math.random()*3)+1),
amount:randomAmount,
category:randomCategory,
merchantName:'Merchant '+i,
transactionDate:randomDate,
description:'Transaction '+i
});
}
deferred.resolve(mockTransactions);
return deferred.promise;
}
return{fetchTransactions:fetchTransactions};
}]);
})();
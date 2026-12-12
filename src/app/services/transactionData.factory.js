(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionDataFactory',['$http','$q','AuthService',function($http,$q,AuthService){
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
var generateMockTransactions=function(){
var transactions=[];
var now=new Date();
for(var i=0;i<120;i++){
var date=new Date(now.getFullYear(),now.getMonth()-Math.floor(i/10),Math.floor(Math.random()*28)+1);
transactions.push({
transactionId:'t'+i,
cardId:'c'+(Math.floor(Math.random()*3)+1),
amount:Math.floor(Math.random()*500)+20,
category:categories[Math.floor(Math.random()*categories.length)],
date:date,
description:'Transaction '+i,
merchantName:'Merchant '+i
});
}
return transactions;
};
return{
fetchTransactions:function(userId,months){
var deferred=$q.defer();
setTimeout(function(){
deferred.resolve(generateMockTransactions());
},100);
return deferred.promise;
}
};
}]);
})();
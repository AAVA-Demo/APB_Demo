(function(){
'use strict';
angular.module('analyticsModule')
.factory('TransactionDataFactory',['$http','$q','API_ENDPOINTS',function($http,$q,API_ENDPOINTS){
var factory={};
factory.fetchTransactions=function(dateRange){
var deferred=$q.defer();
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
var transactions=[];
for(var i=0;i<100;i++){
var cat=categories[Math.floor(Math.random()*categories.length)];
transactions.push({
transactionId:'txn'+i,
cardId:'card'+(Math.floor(Math.random()*3)+1),
amount:Math.floor(Math.random()*5000)+100,
category:cat,
merchant:'Merchant '+i,
transactionDate:new Date(Date.now()-Math.random()*30*24*60*60*1000),
description:'Transaction '+i
});
}
deferred.resolve(transactions);
return deferred.promise;
};
return factory;
}]);
})();
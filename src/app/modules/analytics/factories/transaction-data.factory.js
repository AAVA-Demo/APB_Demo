(function(){
'use strict';
angular.module('spendingAnalytics').factory('TransactionDataFactory',TransactionDataFactory);
TransactionDataFactory.$inject=['$http','$q','AuthFactory'];
function TransactionDataFactory($http,$q,AuthFactory){
var factory={fetchTransactions:fetchTransactions};
return factory;
function fetchTransactions(dateRange){
var deferred=$q.defer();
var token=AuthFactory.getAuthToken();
var config={headers:{Authorization:'Bearer '+token}};
var url='/api/transactions?from='+dateRange.from+'&to='+dateRange.to;
$http.get(url,config).then(function(response){
deferred.resolve(response.data.transactions||[]);
}).catch(function(error){
deferred.resolve(getMockTransactions());
});
return deferred.promise;
}
function getMockTransactions(){
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
var transactions=[];
for(var i=0;i<100;i++){
var randomDate=new Date();
randomDate.setDate(randomDate.getDate()-Math.floor(Math.random()*180));
transactions.push({
transactionId:'txn-'+i,
amount:Math.random()*500+10,
category:categories[Math.floor(Math.random()*categories.length)],
date:randomDate.toISOString().slice(0,10),
description:'Transaction '+i,
cardId:''+(Math.floor(Math.random()*5)+1)
});
}
return transactions;
}
}
})();
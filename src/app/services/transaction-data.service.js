(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionDataService',['$http','$q',function($http,$q){
var service={getTransactions:getTransactions};
return service;
function getTransactions(userId,dateRange){
var deferred=$q.defer();
var url='/api/transactions?userId='+userId+'&from='+dateRange.from+'&to='+dateRange.to;
$http.get(url).then(function(response){
deferred.resolve(response.data);
},function(error){
if(error.status===-1){
var mockTransactions=generateMockTransactions();
deferred.resolve(mockTransactions);
}
else{deferred.reject(error);}
});
return deferred.promise;
}
function generateMockTransactions(){
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
var merchants=['Restaurant A','Gas Station B','Mall C','Airline D','Cinema E','Electric Co','Hospital F','University G','Store H'];
var transactions=[];
var now=new Date();
for(var i=0;i<500;i++){
var date=new Date(now.getFullYear(),now.getMonth()-Math.floor(Math.random()*12),Math.floor(Math.random()*28)+1);
var catIndex=Math.floor(Math.random()*categories.length);
transactions.push({transactionId:'txn'+i,cardId:'card'+(Math.floor(Math.random()*3)+1),amount:Math.floor(Math.random()*5000)+100,category:categories[catIndex],merchantName:merchants[catIndex],transactionDate:date.toISOString(),description:'Transaction at '+merchants[catIndex]});
}
return transactions;
}
}]);
})();
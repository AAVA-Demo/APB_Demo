(function(){
'use strict';
angular.module('analyticsModule').factory('TransactionDataService',['$http','$q','AuthService',function($http,$q,AuthService){
var service={getTransactions:getTransactions};
return service;
function getTransactions(months){
var deferred=$q.defer();
var token=AuthService.getToken();
$http.get('/api/transactions?months='+months,{headers:{Authorization:'Bearer '+token},cache:true}).then(function(response){
deferred.resolve(response.data);
},function(error){
if(error.status===404||error.status===0){
var mockTransactions=generateMockTransactions(months);
deferred.resolve(mockTransactions);
}else{
deferred.reject(error);
}
});
return deferred.promise;
}
function generateMockTransactions(months){
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
var transactions=[];
var now=new Date();
for(var m=0;m<months;m++){
var monthDate=new Date(now.getFullYear(),now.getMonth()-m,1);
for(var i=0;i<20;i++){
var day=Math.floor(Math.random()*28)+1;
var txnDate=new Date(monthDate.getFullYear(),monthDate.getMonth(),day);
transactions.push({transactionId:'txn-'+m+'-'+i,cardId:'c'+((i%3)+1),amount:Math.floor(Math.random()*5000)+100,category:categories[Math.floor(Math.random()*categories.length)],date:txnDate.toISOString(),description:'Transaction '+i});
}
}
return transactions;
}
}]);
})();
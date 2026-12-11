(function(){
'use strict';
angular.module('creditCardApp').service('TransactionService',['$http','$q',function($http,$q){
this.getTransactions=function(dateRange){
var params={};
if(dateRange&&dateRange.from){
params.from=dateRange.from;
}
if(dateRange&&dateRange.to){
params.to=dateRange.to;
}
return $http.get('/api/transactions',{params:params}).then(function(response){
return response.data.map(function(txn){
return{
transactionId:txn.transactionId,
cardId:txn.cardId,
amount:txn.amount||0,
category:txn.category||'Miscellaneous',
date:new Date(txn.date),
merchant:txn.merchant||'Unknown',
description:txn.description||''
};
});
},function(error){
return $q.reject(error);
});
};
}]);
})();